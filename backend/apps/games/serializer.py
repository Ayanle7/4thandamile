from rest_framework import serializers
from apps.games.models import Game
from apps.teams.models import Team
from django.db.models import Q


class TeamSerializer(serializers.ModelSerializer):
    class Meta:
        model = Team
        fields = ['id', 'name', 'abbreviation', 'city']


class GameSerializer(serializers.ModelSerializer):

    class Meta:
        model = Game
        fields = [
            'id', 'season', 'week', 'home_team', 'away_team', 'stadium', 'kickoff', 'home_score', 'away_score', 'status'
        ]

    # Core validation layer
    def validate(self, data):
        home = data.get('home_team', getattr(self.instance, 'home_team', None))
        away = data.get('away_team', getattr(self.instance, 'away_team', None))
        season = data.get('season', getattr(self.instance, 'season', None))
        week = data.get('week', getattr(self.instance, 'week', None))

        #  Strict check for POST
        if self.instance is None and not all([home, away, season, week]):
            raise serializers.ValidationError({
                "non_field_errors": ["Missing required fields."]
            })

        # 🔹 Same team
        if home == away:
            raise serializers.ValidationError({
                "non_field_errors": ["Home and away teams must be different."]
            })

        base_qs = Game.objects.filter(season=season, week=week)

        # 🔹 Duplicate matchup (order-independent)
        duplicate_qs = base_qs.filter(
            Q(home_team=home, away_team=away) |
            Q(home_team=away, away_team=home)
        )

        if self.instance:
            duplicate_qs = duplicate_qs.exclude(id=self.instance.id)

        if duplicate_qs.exists():
            raise serializers.ValidationError({
                "non_field_errors": [
                    "This matchup already exists for that week and season."
                ]
            })

        #  Team plays once per week
        team_qs = base_qs.filter(
            Q(home_team=home) | Q(away_team=home) |
            Q(home_team=away) | Q(away_team=away)
        ).exclude(id=getattr(self.instance, 'id', None))

        if team_qs.exists():
            raise serializers.ValidationError({
                "non_field_errors": [
                    "A team can only play once per week."
                ]
            })

        return data

    # Field-level validation
    def validate_week(self, value):
        if value < 1 or value > 18:
            raise serializers.ValidationError(
                "Week must be between 1 and 18."
            )
        return value

    def validate_season(self, value):
        if value < 1900 or value > 2100:
            raise serializers.ValidationError(
                "Season must be a realistic year."
            )
        return value

    def validate_home_score(self, value):
        if value < 0:
            raise serializers.ValidationError("Score cannot be negative.")
        return value

    def validate_away_score(self, value):
        if value < 0:
            raise serializers.ValidationError("Score cannot be negative.")
        return value