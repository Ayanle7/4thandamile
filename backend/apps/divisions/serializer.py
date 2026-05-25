from rest_framework import serializers
from apps.divisions.models import Division
from apps.teams.serializer import TeamSerializer


class DivisionSerializer(serializers.ModelSerializer):

    teams = TeamSerializer(many=True, read_only=True)

    class Meta:
        model = Division
        fields = ['id', 'conference', 'region', 'teams']