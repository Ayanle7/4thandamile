from rest_framework import serializers
from apps.players.models import Player

class PlayerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Player
        fields = ['id', 'first_name', 'last_name', 'position', 'team', 'is_active', 'jersey_number', 'created', 'updated']
        read_only_fields = ["id", 'created', 'updated']