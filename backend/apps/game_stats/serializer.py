from rest_framework import serializers
from apps.game_stats.models import GameStats

class GameStatSerializer(serializers.ModelSerializer):
    total_yards = serializers.SerializerMethodField()
    class Meta:
        model = GameStats
        fields = [
                    'id', 'game', 'team', 'pass_completions', 'pass_attempts', 'passing_yards', 'passing_touchdowns', 'interceptions_thrown',
                    'times_sacked', 'sack_yards_lost', 'rush_attempts', 'rushing_yards', 'rushing_touchdowns', 'fumbles_lost',
                    'sacks', 'interceptions', 'forced_fumbles', 'fumbles_recovered', 'defensive_touchdowns', 'field_goals_made', 'field_goals_attempted',
                    'extra_points_made', 'extra_points_attempted', 'punts', 'punt_yards', 'first_downs', 'third_down_attempts', 'third_down_conversions',
                    'fourth_down_attempts', 'fourth_down_conversions', 'time_of_possession', 'red_zone_attempts', 'red_zone_conversions', 'penalties',
                    'penalty_yards', 'total_yards', 'created', 'updated'
                    
                ]  

        read_only_fields = ["id", 'created', 'updated']

    def get_total_yards(self, obj):
        return obj.passing_yards + obj.rushing_yards - obj.sack_yards_lost
    
    


