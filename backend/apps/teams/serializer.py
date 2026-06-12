from rest_framework import serializers
from apps.teams.models import Team

class TeamSerializer(serializers.ModelSerializer):

    class Meta:
        model = Team
        fields = [
            'id',
            'name',
            'abbreviation',
            'city',
            'division',
            'logo',
            'primary_color'
        ]
        read_only_fields = ['id']

    def validate_abbreviation(self, value):
        value = value.upper()

        if len(value) > 5:
            raise serializers.ValidationError("Abbreviation too long.")

        return value

  