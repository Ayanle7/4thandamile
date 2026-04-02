from rest_framework import serializers
from .models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class UserSerializer(serializers.ModelSerializer):

    id = serializers.UUIDField(source='public_id',read_only=True, format='hex')

    created = serializers.DateTimeField(read_only=True)
    updated = serializers.DateTimeField(read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'password', 'first_name', 'last_name', 'email',
            'created', 'updated'
        ]
        extra_kwargs = {
             'password': {'write_only': True}
        }
        read_only_fields = ['is_active']

    def create(self, validated_data):
        password = validated_data.pop('password', None)

        if not password:
            raise serializers.ValidationError("Password is required")

        # Validate password BEFORE user creation (no user needed)
        validate_password(password)

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        return user
    
    def update(self, instance, validated_data):
        password = validated_data.pop("password", None)

        for field, value in validated_data.items():
            setattr(instance, field, value)

        if password:
            validate_password(password)
            instance.set_password(password)

        instance.save()
        return instance
    

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "email"