from rest_framework import serializers
from .models import Game
from apps.teams.models import Team

class TeamSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Team
        fields = ['name', 'abbreviation', 'city']

class GameSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Game
        fields = ['id', 'week', 'home_team', 'away_team', 'stadium', 'kickoff' ]

        