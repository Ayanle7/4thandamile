from django.db import transaction
from django.core.exceptions import ValidationError
from apps.divisions.models import Division


@transaction.atomic
def add_team_to_division(division_id, team):
    try:
        division = Division.objects.select_for_update().get(id=division_id)
    except Division.DoesNotExist:
        raise ValidationError("Division does not exist")

    if division.teams.select_for_update().count() >= 4:
        raise ValidationError("Division already has 4 teams")

    if team.division_id == division.id:
        return team

    team.division = division
    team.save(update_fields=["division"])

    return team

from functools import cmp_to_key

from apps.games.models import Game


def winning_percentage(wins, losses, ties):
    games_played = wins + losses + ties

    if games_played == 0:
        return 0.0

    return (wins + 0.5 * ties) / games_played


def get_record(games, team_id):
    wins = losses = ties = 0

    for game in games:
        if game.home_team_id == team_id:
            team_score = game.home_score
            opponent_score = game.away_score
        else:
            team_score = game.away_score
            opponent_score = game.home_score

        if team_score > opponent_score:
            wins += 1
        elif team_score < opponent_score:
            losses += 1
        else:
            ties += 1

    return wins, losses, ties


def sort_division_standings(teams, standings, season):
    games = list(
        Game.objects.filter(
            season=season,
            status=Game.Status.FINAL,
            game_type=Game.GameType.REGULAR_SEASON,
        ).select_related(
            "home_team__division",
            "away_team__division",
        )
    )

    team_by_abbreviation = {
        team.abbreviation: team
        for team in teams
    }

    team_records = {
        row["abbreviation"]: row
        for row in standings
    }

    division_team_ids = {team.id for team in teams}

    def compare_teams(a, b):
        team_a = team_by_abbreviation[a["abbreviation"]]
        team_b = team_by_abbreviation[b["abbreviation"]]

        pct_a = winning_percentage(
            a["wins"], a["losses"], a["ties"]
        )
        pct_b = winning_percentage(
            b["wins"], b["losses"], b["ties"]
        )

        if pct_a != pct_b:
            return -1 if pct_a > pct_b else 1

        head_to_head = [
            game for game in games
            if {
                game.home_team_id,
                game.away_team_id,
            } == {team_a.id, team_b.id}
        ]

        if head_to_head:
            record_a = get_record(head_to_head, team_a.id)
            record_b = get_record(head_to_head, team_b.id)

            pct_a = winning_percentage(*record_a)
            pct_b = winning_percentage(*record_b)

            if pct_a != pct_b:
                return -1 if pct_a > pct_b else 1

        def division_games(team):
            return [
                game for game in games
                if (
                    game.home_team_id == team.id
                    or game.away_team_id == team.id
                )
                and (
                    (
                        game.home_team_id == team.id
                        and game.away_team_id in division_team_ids
                    )
                    or (
                        game.away_team_id == team.id
                        and game.home_team_id in division_team_ids
                    )
                )
            ]

        record_a = get_record(
            division_games(team_a), team_a.id
        )
        record_b = get_record(
            division_games(team_b), team_b.id
        )

        pct_a = winning_percentage(*record_a)
        pct_b = winning_percentage(*record_b)

        if pct_a != pct_b:
            return -1 if pct_a > pct_b else 1

        def conference_games(team):
            return [
                game for game in games
                if (
                    game.home_team_id == team.id
                    or game.away_team_id == team.id
                )
                and (
                    (
                        game.home_team_id == team.id
                        and game.away_team.division.conference
                        == team.division.conference
                    )
                    or (
                        game.away_team_id == team.id
                        and game.home_team.division.conference
                        == team.division.conference
                    )
                )
            ]

        record_a = get_record(
            conference_games(team_a), team_a.id
        )
        record_b = get_record(
            conference_games(team_b), team_b.id
        )

        pct_a = winning_percentage(*record_a)
        pct_b = winning_percentage(*record_b)

        if pct_a != pct_b:
            return -1 if pct_a > pct_b else 1

        return 0

    return sorted(
        standings,
        key=cmp_to_key(compare_teams),
    )