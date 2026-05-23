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
            'primary_color',
            'wins',
            'losses',
            'ties'
        ]
        read_only_fields = ['id']

    def validate_abbreviation(self, value):
        value = value.upper()

        if len(value) > 5:
            raise serializers.ValidationError("Abbreviation too long.")

        return value

    def validate(self, data):
        wins = data.get('wins', getattr(self.instance, 'wins', 0))
        losses = data.get('losses', getattr(self.instance, 'losses', 0))
        ties = data.get('ties', getattr(self.instance, 'ties', 0))

        if any(x < 0 for x in [wins, losses, ties]):
            raise serializers.ValidationError(
                "Record values cannot be negative."
            )

        return data