from .models import SecurityQuestionAnswer
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Category, Transaction


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'user']
        read_only_fields = ['user']

class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = ['id', 'type', 'amount', 'description', 'date', 'category', 'user']
        read_only_fields = ['user']

class SecurityQuestionAnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = SecurityQuestionAnswer
        fields = ['id', 'question', 'answer', 'user']
        read_only_fields = ['user']
