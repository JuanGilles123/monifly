from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    CreateUserView, 
    UserProfileView, 
    TransactionViewSet,
    SetSecurityQuestionsView,
    GetUserSecurityQuestionsView,
    VerifySecurityAnswersView,
    ResetPasswordView,
    GoogleLoginView,
    DashboardDataView
)

router = DefaultRouter()
router.register(r'transactions', TransactionViewSet, basename='transaction')

urlpatterns = [
    # Autenticación
    path('register/', CreateUserView.as_view(), name='register'),
    path('token/', TokenObtainPairView.as_view(), name='get_token'),
    path('token/refresh/', TokenRefreshView.as_view(), name='refresh_token'),
    
    # Perfil y Datos
    path('auth/google/', GoogleLoginView.as_view(), name='google_login'),
    path('profile/', UserProfileView.as_view(), name='user_profile'),
    path('dashboard-data/', DashboardDataView.as_view(), name='dashboard_data'),
    path('set-security-questions/', SetSecurityQuestionsView.as_view(), name='set_security_questions'),
    
    # Recuperación de Contraseña
    path('get-user-questions/', GetUserSecurityQuestionsView.as_view(), name='get_user_questions'),
    path('verify-answers/', VerifySecurityAnswersView.as_view(), name='verify_answers'),
    path('reset-password/', ResetPasswordView.as_view(), name='reset_password'),

    path('', include(router.urls)),
]
