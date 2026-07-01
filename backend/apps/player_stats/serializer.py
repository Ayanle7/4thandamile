from rest_framework import serializers
from apps.player_stats.models import PlayerStats

class PlayerStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlayerStats
        fields = [
                  'id', 'player', 'team', 'game', 'pass_completions', 'pass_attempts', 'passing_yards', 
                  'passing_touchdown', 'interceptions_thrown', 'targets', 'receptions', 'receiving_yards', 
                  'receiving_touchdown', 'rushing_attempts', 'rushing_yards', 'rushing_touchdowns', 'fumbles', 
                  'tackles', 'assisted_tackles', 'sacks','interceptions', 'forced_fumbles', 'fumbles_recovered',
                  'passes_defended', 'defensive_touchdown', 'field_goals_made', 'field_goals_attempted',
                  'extra_points_made', 'extra_points_attempted', 'punts', 'punt_yards', 'created', 'updated'
                  ]

        read_only_fields = ["id", 'created', 'updated']

