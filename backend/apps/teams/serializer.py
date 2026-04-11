from rest_framework import serializers
from apps.teams.models import Team

class TeamSerializer(serializers.ModelSerializer):
    class Meta: 
       
        model = Team
        fields = ['name', 'abbreviation', 'city', 'wins', 'losses', 'ties', 'logo', 'primary_color']

    name = serializers.CharField(required=False) # prevents all field being required in put endpoint