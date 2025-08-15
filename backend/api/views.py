from django.db.models import Sum, Q
from datetime import datetime
from oauth2client.client import flow_from_clientsecrets, FlowExchangeError
import json
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password, check_password
from rest_framework import generics, viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Transaction, SecurityQuestionAnswer
from .serializers import UserSerializer, TransactionSerializer, SecurityQuestionAnswerSerializer
import requests
# --- Vistas de Autenticación y Usuario ---

class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

# --- Vista para Transacciones (sin cambios) ---

class TransactionViewSet(viewsets.ModelViewSet):
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

# --- NUEVAS VISTAS PARA RECUPERACIÓN CON PREGUNTAS ---

class SetSecurityQuestionsView(generics.CreateAPIView):
    serializer_class = SecurityQuestionAnswerSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        # Encriptar la respuesta antes de guardarla
        answer = make_password(serializer.validated_data['answer'])
        serializer.save(user=self.request.user, answer=answer)

class GetUserSecurityQuestionsView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        username = request.data.get('username')
        try:
            user = User.objects.get(username=username)
            questions = user.security_questions.all()
            # Devolvemos solo las preguntas, no las respuestas
            return Response([{'id': q.id, 'question': q.question} for q in questions])
        except User.DoesNotExist:
            return Response({'error': 'Usuario no encontrado'}, status=status.HTTP_404_NOT_FOUND)

class VerifySecurityAnswersView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        username = request.data.get('username')
        answers = request.data.get('answers') # Espera una lista de {'id': x, 'answer': 'y'}

        try:
            user = User.objects.get(username=username)
            for answer_data in answers:
                question_answer = SecurityQuestionAnswer.objects.get(id=answer_data['id'], user=user)
                # Comparamos la respuesta enviada con la encriptada en la BD
                if not check_password(answer_data['answer'], question_answer.answer):
                    return Response({'error': 'Una o más respuestas son incorrectas'}, status=status.HTTP_400_BAD_REQUEST)
            # Si todas las respuestas son correctas, permitimos el reseteo
            # (En una app real, generaríamos un token temporal aquí por seguridad)
            return Response({'success': 'Respuestas correctas. Puedes cambiar tu contraseña.'})
        except (User.DoesNotExist, SecurityQuestionAnswer.DoesNotExist):
            return Response({'error': 'Datos inválidos'}, status=status.HTTP_400_BAD_REQUEST)

class ResetPasswordView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        # Aquí asumimos que el usuario ya verificó sus preguntas
        try:
            user = User.objects.get(username=username)
            user.set_password(password)
            user.save()
            return Response({'success': 'Contraseña actualizada exitosamente.'})
        except User.DoesNotExist:
            return Response({'error': 'Usuario no encontrado'}, status=status.HTTP_404_NOT_FOUND)

class GoogleLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        access_token = request.data.get('access_token')
        if not access_token:
            return Response({'error': 'No se proporcionó el token de acceso de Google.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # Usar el token de acceso para obtener la info del usuario desde Google
            user_info_url = 'https://www.googleapis.com/oauth2/v1/userinfo'
            params = {'access_token': access_token}
            response = requests.get(user_info_url, params=params)
            response.raise_for_status()  # Lanza un error si la petición a Google falla
            user_info = response.json()

            email = user_info['email']
            is_new_user = False

            # Buscamos o creamos el usuario en nuestra base de datos
            try:
                user = User.objects.get(email=email)
            except User.DoesNotExist:
                username = email.split('@')[0]
                counter = 1
                while User.objects.filter(username=username).exists():
                    username = f"{email.split('@')[0]}{counter}"
                    counter += 1
                
                user = User.objects.create_user(
                    username=username,
                    email=email,
                    password=User.objects.make_random_password()
                )
                is_new_user = True
            
            # Generamos nuestros propios tokens de MoniFly
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'is_new': is_new_user, # Devolvemos si el usuario es nuevo
            })

        except requests.exceptions.HTTPError:
            return Response({'error': 'Token de Google inválido o expirado.'}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': 'Ocurrió un error inesperado.'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
class DashboardDataView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        today = datetime.now()

        # 1. Calcular Balance Total
        total_income = Transaction.objects.filter(user=user, type='INCOME').aggregate(total=Sum('amount'))['total'] or 0
        total_expense = Transaction.objects.filter(user=user, type='EXPENSE').aggregate(total=Sum('amount'))['total'] or 0
        total_balance = total_income - total_expense

        # 2. Calcular Ingresos y Gastos del Mes Actual
        monthly_income = Transaction.objects.filter(
            user=user, type='INCOME', date__year=today.year, date__month=today.month
        ).aggregate(total=Sum('amount'))['total'] or 0
        
        monthly_expense = Transaction.objects.filter(
            user=user, type='EXPENSE', date__year=today.year, date__month=today.month
        ).aggregate(total=Sum('amount'))['total'] or 0

        # 3. Obtener 5 Transacciones Recientes
        recent_transactions = Transaction.objects.filter(user=user).order_by('-date', '-created_at')[:5]
        
        # 4. Obtener Bolsillos (Savings Pockets) - (Lo haremos en el siguiente paso)
        
        # Ensamblar los datos
        data = {
            'total_balance': total_balance,
            'monthly_income': monthly_income,
            'monthly_expense': monthly_expense,
            'recent_transactions': TransactionSerializer(recent_transactions, many=True).data,
        }
        
        return Response(data)

