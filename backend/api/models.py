from django.db import models
from django.contrib.auth.models import User

# --- Modelo para las Categorías de Gastos ---
# Cada gasto pertenecerá a una categoría.
class Category(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="categories")
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

# --- Modelo Principal de Transacciones (Ingresos y Gastos) ---
# Este modelo guardará cada movimiento de dinero.
class Transaction(models.Model):
    TRANSACTION_TYPE_CHOICES = [
        ('INCOME', 'Ingreso'),
        ('EXPENSE', 'Gasto'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="transactions")
    type = models.CharField(max_length=7, choices=TRANSACTION_TYPE_CHOICES)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.CharField(max_length=255)
    date = models.DateField()
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.type} - {self.amount} - {self.user.username}"

# --- Modelo para la Gestión de Deudas ---
# Para que el usuario pueda registrar y seguir sus deudas.
class Debt(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="debts")
    creditor = models.CharField(max_length=100) # A quién se le debe
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    paid_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    due_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Deuda a {self.creditor} - {self.user.username}"

# --- Modelo para los "Bolsillos" de Ahorro ---
# Metas de ahorro específicas del usuario.
class SavingsPocket(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="pockets")
    name = models.CharField(max_length=100)
    goal_amount = models.DecimalField(max_digits=10, decimal_places=2)
    current_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Bolsillo: {self.name} - {self.user.username}"
    
# --- Modelo para Preguntas de Seguridad ---
class SecurityQuestionAnswer(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="security_questions")
    question = models.CharField(max_length=255)
    answer = models.CharField(max_length=255) # Las respuestas se guardarán encriptadas

    def __str__(self):
        return f"{self.user.username} - {self.question}"
