from django.core.management.base import BaseCommand
from django.db import transaction

import nflreadpy as nfl
import pandas as pd

from apps.games.models import Game
from apps.game_stats.models  import GameStats
from apps.teams.models import Team
from apps.game_stats.services import get_advanced_team_stats

class Command(BaseCommand):
    help = "Synchronises NFL team game statistics"

    def add_arguments(self, parser):
        parser.add_argument("--season", type=int, required=True)

    @transaction.atomic
    def handle(self, *args, **options):
        season = options["season"]

        self.stdout.write(
            f"Fetching game statistics for {season}..."
        )

        stats = nfl.load_team_stats(
            [season],
            summary_level="week",
        ).to_pandas()
        pbp = nfl.load_pbp([season]).to_pandas()

        created = 0
        updated = 0
        skipped = 0

        TEAM_ABBREVIATION_MAP = {
            "AZ": "ARI",
        }

        for _, row in stats.iterrows():

            team_abbreviation = TEAM_ABBREVIATION_MAP.get(
                row["team"],
                row["team"],
            )

            opponent_abbreviation = TEAM_ABBREVIATION_MAP.get(
                row["opponent_team"],
                row["opponent_team"],
            )

            try:
                team = Team.objects.get(
                    abbreviation=team_abbreviation
                )

                opponent = Team.objects.get(
                    abbreviation=opponent_abbreviation
                )

            except Team.DoesNotExist:
                skipped += 1
                continue

            try:
                game = Game.objects.get(
                    season=row["season"],
                    week=row["week"],
                    home_team__in=[team, opponent],
                    away_team__in=[team, opponent],
                )
            except Game.DoesNotExist:
                self.stdout.write(
                    self.style.WARNING(
                        f"Game not found: "
                        f"{team_abbreviation} vs "
                        f"{opponent_abbreviation}, "
                        f"{row['season']} Week {row['week']}"
                    )
                )
                skipped += 1
                continue

            first_downs = (
                int(row["passing_first_downs"])
                + int(row["rushing_first_downs"])
            )
            advanced_stats = get_advanced_team_stats(
                pbp,
                row["game_id"],
                team_abbreviation,
            )

            _, created_flag = GameStats.objects.update_or_create(
                game=game,
                team=team,
                defaults={
                    "pass_completions": int(row["completions"]),
                    "pass_attempts": int(row["attempts"]),
                    "passing_yards": int(row["passing_yards"]),
                    "passing_touchdowns": int(row["passing_tds"]),
                    "interceptions_thrown": int(
                        row["passing_interceptions"]
                    ),
                    "times_sacked": int(row["sacks_suffered"]),
                    "sack_yards_lost": int(row["sack_yards_lost"]),

                    "rush_attempts": int(row["carries"]),
                    "rushing_yards": int(row["rushing_yards"]),
                    "rushing_touchdowns": int(row["rushing_tds"]),
                    "fumbles_lost": int(row["fumbles_lost_total"]),

                    "sacks": int(row["def_sacks"]),
                    "interceptions": int(row["def_interceptions"]),
                    "forced_fumbles": int(row["def_fumbles_forced"]),
                    "fumbles_recovered": int(
                        row["fumble_recovery_opp"]
                    ),
                    "defensive_touchdowns": int(row["def_tds"]),

                    "field_goals_made": int(row["fg_made"]),
                    "field_goals_attempted": int(row["fg_att"]),
                    "extra_points_made": int(row["pat_made"]),
                    "extra_points_attempted": int(row["pat_att"]),
                    "punts": int(row["pt_att"]),
                    "punt_yards": int(row["pt_yards"]),

                    "first_downs": first_downs,
                    "penalties": int(row["penalties"]),
                    "penalty_yards": int(row["penalty_yards"]),
                    "third_down_attempts": advanced_stats["third_down_attempts"],
                    "third_down_conversions": advanced_stats["third_down_conversions"],
                    "fourth_down_attempts": advanced_stats["fourth_down_attempts"],
                    "fourth_down_conversions": advanced_stats["fourth_down_conversions"],
                    "time_of_possession": advanced_stats["time_of_possession"],
                    "red_zone_attempts": advanced_stats["red_zone_attempts"],
                    "red_zone_conversions": advanced_stats["red_zone_conversions"],
                    }
            )

            if created_flag:
                created += 1
            else:
                updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Sync complete. "
                f"Created: {created}, "
                f"Updated: {updated}, "
                f"Skipped: {skipped}"
            )
        )

        