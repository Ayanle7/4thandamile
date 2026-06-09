from rest_framework import serializers
from apps.games.models import Game


class GameSerializer(serializers.ModelSerializer):

    class Meta:
        model = Game
        fields = [
            'id', 'season', 'week', 'home_team', 'away_team',
            'stadium', 'kickoff', 'home_score', 'away_score', 'status'
        ]

    def validate(self, data):
        home = data.get('home_team', getattr(self.instance, 'home_team', None))
        away = data.get('away_team', getattr(self.instance, 'away_team', None))
        season = data.get('season', getattr(self.instance, 'season', None))
        week = data.get('week', getattr(self.instance, 'week', None))

        if self.instance is None and not all([home, away, season, week]):
            raise serializers.ValidationError({
                "non_field_errors": ["Missing required fields."]
            })

        if home == away:
            raise serializers.ValidationError({
                "non_field_errors": ["Home and away teams must be different."]
            })

        return data

    def validate_week(self, value):
        if value < 1 or value > 18:
            raise serializers.ValidationError("Week must be between 1 and 18.")
        return value

    def validate_season(self, value):
        if value < 1900 or value > 2100:
            raise serializers.ValidationError("Season must be a realistic year.")
        return value

    def validate_home_score(self, value):
        if value < 0:
            raise serializers.ValidationError("Score cannot be negative.")
        return value

    def validate_away_score(self, value):
        if value < 0:
            raise serializers.ValidationError("Score cannot be negative.")
        return value
    