from django.core.exceptions import ValidationError
from apps.games.models import Game
from django.db import transaction
from django.db.models import Q, F

@transaction.atomic
def finalize_game(game_id: int, home_score: int, away_score: int) -> Game:
    """
    Finalizes a game by setting the scores and marking it as FINAL.

    Rules:
    - Scores cannot be negative
    - Sets status to FINAL and records the updated timestamp
    """
    game = Game.objects.select_for_update().get(id=game_id)

    if game.status == Game.Status.FINAL:

        raise ValidationError("Game is already finalized.")

    if home_score < 0 or away_score < 0:
        raise ValidationError("Scores cannot be negative.")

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

def validate_week_matches_game_type(week, game_type):
     
    if 1 <= week <= Game.GameType.REGULAR_SEASON:
        if game_type != "regular_season":
            raise ValidationError(f"Week {week} must be 'regular_season'. Got '{game_type}'.")

    elif week == Game.GameType.WILDCARD_WEEKEND:
        if game_type != "wildcard_weekend":
            raise ValidationError(f"Week 19 must be 'wildcard_weekend'. Got '{game_type}'.")

    elif week == Game.GameType.DIVISIONAL_ROUND:
        if game_type != "divisional_round":
            raise ValidationError(f"Week 20 must be 'divisional_round'. Got '{game_type}'.")

    elif week == Game.GameType.CONFERENCE_CHAMPIONSHIP:
        if game_type != "conference_championship":
            raise ValidationError(f"Week 21 must be 'conference_championship'. Got '{game_type}'.")

    elif week == Game.GameType.SUPER_BOWL:
        if game_type != "super_bowl":
            raise ValidationError(f"Week 22 must be 'super_bowl'. Got '{game_type}'.")

    else:
        raise ValidationError(f"Week {week} is not a valid NFL week (must be 1-22).")

def validate_playoff_conferences(game_type, home_team, away_team):

    same_conference_rounds = [
        Game.GameType.WILDCARD_WEEKEND,
        Game.GameType.DIVISIONAL_ROUND,
        Game.GameType.CONFERENCE_CHAMPIONSHIP,
    ]

    if game_type in same_conference_rounds:
        if home_team.division.conference != away_team.division.conference:
            raise ValidationError(
                f"{game_type} requires both teams to be in the same conference."
            )

    elif game_type == Game.GameType.SUPER_BOWL:
        if home_team.division.conference == away_team.division.conference:
            raise ValidationError(
                "The Super Bowl cannot have teams from the same conference."
            )
    
def validate_game_is_final(game):
    """
    Validates that a game is in FINAL status.
    Used across multiple apps that require a completed game.
    """
    if game.status != Game.Status.FINAL:
        raise ValidationError(
            f"Game is not finalized. Current status: {game.status}"
        )

def get_team_record(team, season):
    games = (
        Game.objects.filter(
            status=Game.Status.FINAL,
            season=season,
        )
        .filter(Q(home_team=team) | Q(away_team=team))
        .select_related("home_team__division", "away_team__division")
    )

    wins = losses = ties = 0
    points_for = points_against = 0

    division_wins = division_losses = division_ties = 0
    conference_wins = conference_losses = conference_ties = 0

    for game in games:
        if game.home_team_id == team.id:
            team_score = game.home_score
            opponent_score = game.away_score
            opponent = game.away_team
        else:
            team_score = game.away_score
            opponent_score = game.home_score
            opponent = game.home_team

        points_for += team_score
        points_against += opponent_score

        if team_score > opponent_score:
            result = "win"
            wins += 1
        elif team_score < opponent_score:
            result = "loss"
            losses += 1
        else:
            result = "tie"
            ties += 1

        # Division record
        if opponent.division_id == team.division_id:
            if result == "win":
                division_wins += 1
            elif result == "loss":
                division_losses += 1
            else:
                division_ties += 1

        # Conference record
        if opponent.division.conference == team.division.conference:
            if result == "win":
                conference_wins += 1
            elif result == "loss":
                conference_losses += 1
            else:
                conference_ties += 1

    return {
        "wins": wins,
        "losses": losses,
        "ties": ties,
        "points_for": points_for,
        "points_against": points_against,
        "division_wins": division_wins,
        "division_losses": division_losses,
        "division_ties": division_ties,
        "conference_wins": conference_wins,
        "conference_losses": conference_losses,
        "conference_ties": conference_ties,
    }


    
        


