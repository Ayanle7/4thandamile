from rest_framework import serializers
from .models import Division
from apps.teams.serializer import TeamSerializer



class DivisionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Division
        fields = ['conference', 'region', 'teams']
    
    teams = TeamSerializer(many=True, read_only=True)