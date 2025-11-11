from rest_framework import serializers
from .models import User


class UserSerializer(serializers.ModelSerializer):

    id = serializers.UUIDField(source='public_id',read_only=True, format='hex')

    created = serializers.DateTimeField(read_only=True)
    updated = serializers.DateTimeField(read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'password', 'first_name', 'last_name', 'email',
            'is_active', 'created', 'updated'
        ]
        read_only_fields = ['is_active']

    def create(self, validated_data):
        password = validated_data.pop('password', None)  # remove raw password
        user = super().create(validated_data)           # create user instance
        if password:
            user.set_password(password)                 # hash it
            user.is_active = True                        # optionally make active
            user.save()
        return user
    
    def update(self, instance, validated_data):
        # Handle password separately
        password = validated_data.pop("password", None)
        if password:
            instance.set_password(password)

        # Update other fields
        for field, value in validated_data.items():
            setattr(instance, field, value)

        # Save the instance
        instance.save()
        return instance


