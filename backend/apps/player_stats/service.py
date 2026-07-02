from django.core.exceptions import ValidationError
from apps.player_stats.models import PlayerStats
from apps.games.models import Game
from django.db import transaction


def validate_player_stat_entry(game, player):
    """
    Validates that a player stat entry can be created for a given game and player.

    Rules:
    - The game must be finalized.
    - The player must be part of the game (either on the home or away team).
    - A stat entry for this player and game must not already exist.
    """
    if game.status != Game.Status.FINAL:
        raise ValidationError("Cannot create stats for a game that is not finalized.")

    if player.team != game.home_team and player.team != game.away_team:
        raise ValidationError("Player is not part of this game.")

    if PlayerStats.objects.filter(game=game, player=player).exists():
        raise ValidationError("Stat entry for this player and game already exists.")
    
    
@transaction.atomic
def create_player_stat(game, player, stats_data):
    """
    Creates a PlayerStats entry after validating the game and player.
    """
    validate_player_stat_entry(game, player)
    # Create the PlayerStats entry
    player_stat = PlayerStats.objects.create(
        game=game,
        player=player,
        team=player.team,
        **stats_data
    )
    
    return player_stat