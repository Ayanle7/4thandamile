from rest_framework import serializers
from .models import Team

class TeamSerializer(serializers.ModelSerializer):
    class Meta: 
       
        model = Team
        fields = ['name', 'abbreviation', 'city', 'wins', 'loses', 'ties', 'logo', 'primary_color']