from rest_framework import serializers
from apps.players.models import Player
from apps.teams.serializer import TeamSerializer

class PlayerSerializer(serializers.ModelSerializer):
    team = TeamSerializer(read_only=True)
    class Meta:
        model = Player
        fields = ['id', 'nfl_player_id', 'first_name', 'last_name', 'position', 'team', 'is_active', 'jersey_number', 
                  'headshot_url', 'height', 'college', 'birth_date', 'created', 'updated', "roster_status", "local_headshot", "headshot_blob_url"]
        read_only_fields = ["id", 'created', 'updated']