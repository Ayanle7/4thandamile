from rest_framework import serializers
from apps.stats.models import Stat  # adjust path if needed

class StatSerializer(serializers.ModelSerializer):
      
    player_name = serializers.CharField(source='player.full_name', read_only=True)
      
    team_name = serializers.CharField(source='player.team.name', read_only=True)


    class Meta:
        model = Stat
        fields = [
            'id',
            'player',
            'game',
            'passing_yards',
            'receiving_yards',
            'rushing_yards',
            'passing_touchdown',
            'rushing_touchdown',
            'receiving_touchdown',
            'defensive_touchdown',
            'interceptions',
            'sacks',
        ]

    def validate(self, data):
        player = data.get('player', getattr(self.instance, 'player', None))
        game = data.get('game', getattr(self.instance, 'game', None))

        if player and game:
            if player.team not in [game.home_team, game.away_team]:
                raise serializers.ValidationError(
                    "Player must belong to one of the teams in the game."
                )

        return data