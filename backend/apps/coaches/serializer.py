from rest_framework import serializers
from .models import Coach
from apps.teams.models import Team

class TeamSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Team
        fields = ['name', 'abbreviation', 'city']


class CoachSerializer(serializers.nodel.Serializer):
    class Meta:
        model = Coach
        fields = ['id', 'name', 'head_coach', 'offensive_coordinator', 'defensive_coordinator']

        