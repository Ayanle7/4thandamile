from apps.teams.models import Team
from django.db.models import Q
from django.core.exceptions import ValidationError
from apps.games.models import Game
from django.db import transaction


ALLOWED_FINAL_STATES = {Game.Status.LIVE}

@transaction.atomic
def finalize_game(game_id: int, home_score: int, away_score: int) -> Game:
    """
    Finalizes a game by setting the scores and marking it as FINAL.

    Rules:
    - Game must be in LIVE status to be finalized
    - Scores cannot be negative
    - Sets status to FINAL and records the updated timestamp
    """
    game = Game.objects.select_for_update().get(id=game_id)


    # --- Guard Clauses ---

    if game.status not in ALLOWED_FINAL_STATES:

        raise ValidationError(

            f"Game cannot be finalized from state: {game.status}"

        )

    if home_score < 0 or away_score < 0:
        raise ValidationError("Scores cannot be negative.")

    # --- Core Logic ---

    game.home_score = home_score
    game.away_score = away_score
    game.status = Game.Status.FINAL
    game.save(update_fields=["home_score", "away_score", "status", "updated"])

    return game

def get_winner(game: Game) -> dict:
    if game.status != Game.Status.FINAL:
        raise ValidationError("Game is not finalized yet.")

    if game.home_score > game.away_score:
        winner = "home"
    elif game.away_score > game.home_score:
        winner = "away"
    else:
        winner = "tie"

    return {
        "winner": winner,
        "home_score": game.home_score,
        "away_score": game.away_score,
    }