from rest_framework import serializers
from apps.games.models import Game
from apps.games.service import validate_week_matches_game_type, validate_playoff_conferences
from django.core.exceptions import ValidationError 
from apps.teams.serializer import TeamSerializer
from apps.teams.models import Team 


class GameSerializer(serializers.ModelSerializer):

    home_team = TeamSerializer(read_only=True)
    away_team = TeamSerializer(read_only=True)
    home_team_id = serializers.PrimaryKeyRelatedField(
        queryset=Team.objects.all(),
        source='home_team',
        write_only=True
    )
    away_team_id = serializers.PrimaryKeyRelatedField(
        queryset=Team.objects.all(),
        source='away_team',
        write_only=True
    )


    class Meta:
        model = Game
        fields = [
            'id', 'season', 'week', 'home_team', 'away_team', 'home_team_id', 'away_team_id', 
            'stadium', 'kickoff', 'home_score', 'away_score', 'status', 'game_type'
        ]

    def validate(self, data):
        home = data.get('home_team', getattr(self.instance, 'home_team', None))
        away = data.get('away_team', getattr(self.instance, 'away_team', None))
        season = data.get('season', getattr(self.instance, 'season', None))
        week = data.get('week', getattr(self.instance, 'week', None))
        game_type = data.get('game_type', getattr(self.instance, 'game_type', None))

        if self.instance is None and not all([home, away, season, week]):
            raise ValidationError({
                "non_field_errors": ["Missing required fields."]
            })

        if home == away:
            raise ValidationError({
                "non_field_errors": ["Home and away teams must be different."]
            })
        
        validate_week_matches_game_type(week, game_type)
        validate_playoff_conferences(game_type, home, away)

        return data

    

    def validate_week(self, value):
        if value < 1 or value > 22:
            raise serializers.ValidationError("Week must be between 1 and 22.")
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
    