from rest_framework import serializers
from apps.teams.models import Team

class TeamSerializer(serializers.ModelSerializer):
    conference = serializers.CharField(
        source="division.conference",
        read_only=True
    )

    class Meta:
        model = Team
        fields = [
            'id',
            'name',
            'abbreviation',
            'city',
            'division',
            'conference',
            'primary_color'
            
        ]
        read_only_fields = ['id']

    def validate_abbreviation(self, value):
        value = value.upper()

        if len(value) > 5:
            raise serializers.ValidationError("Abbreviation too long.")

        return value

  