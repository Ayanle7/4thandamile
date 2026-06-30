from rest_framework import serializers
from apps.player_stats.models import PlayerStats

class PlayerStatSerializer(serializers.ModelSerializer):
    class meta:
        model = PlayerStats
        fields = ['id', 'pass_completions', 'pass_attempts', 'passing_touchdown', 'interceptions_thrown',
                  'targets', 'receptions', 'receiving_yards', 'receiving_touchdown' 'rushing_attempts'
                  'rushing_yards', 'rushing_touchdowns', 'fumbles', 'tackles', 'assisted_tackles', 'sacks'
                  'interceptions', 'forced_fumbles', 'fumbles_recovered', 'passes_defended', 'defensive_touchdown'
                  'field_goals_made', 'field_goals_attempted', 'extra_points_made', 'extra_points_attempted', 'punts', ' punt_yards '
        
        ]

        read_only_fields = ["id",]

