from rest_framework import serializers
from apps.divisions.models import Division
from apps.teams.serializer import TeamSerializer
from apps.divisions.service import add_team_to_division


class DivisionSerializer(serializers.ModelSerializer):

    teams = TeamSerializer(many=True, read_only=True)

    class Meta:
        model = Division
        fields = ['id', 'conference', 'region', 'teams']

    
    
    def update(self, instance, validated_data):

        team = validated_data.get("team")

        division = validated_data.get("division")

        if team and division:

            add_team_to_division(division.id, team)

        return super().update(instance, validated_data)