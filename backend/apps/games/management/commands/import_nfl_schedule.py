from django.core.management.base import BaseCommand
import nflreadpy as nfl
from apps.teams.models import Team
from apps.games.models import Game
from datetime import datetime
import pandas as pd
from django.utils import timezone
import pytz


class Command(BaseCommand):
    help = "Fetches NFL schedule data"

    def add_arguments(self, parser):
        parser.add_argument("--season", type=int, required=True)

    def handle(self, *args, **options):
        season = options["season"]

        # 1. Fetch schedule
        self.stdout.write(f"Fetching schedule for {season}...")
        schedule = nfl.load_schedules([season]).to_pandas()

        # 2. Define game_type mapping
        GAME_TYPE_MAP = {
            "REG": "regular_season",
            "WK": "wildcard_weekend",
            "DIV": "divisional_round",
            "CON": "conference_championship",
            "SB": "super_bowl",
        }

        # 3. Track counters
        created_games = 0
        updated_games = 0
        skipped_games = 0

        # 4. Loop through each row
        for _, row in schedule.iterrows():

            try:
                home_team = Team.objects.get(
                    abbreviation=row["home_team"]
                )
                away_team = Team.objects.get(
                    abbreviation=row["away_team"]
                )
            except Team.DoesNotExist:

                self.stdout.write(
                    f"Missing: {row['away_team']} @ {row['home_team']}"
                )

                skipped_games += 1
                continue

            # Map game type
            game_type = GAME_TYPE_MAP[row["game_type"]]

            # Create kickoff datetime
            if pd.isna(row["gametime"]):
                kickoff = None
            else:
                game_date = datetime.strptime(
                    row["gameday"], "%Y-%m-%d"
                ).date()

                game_time = datetime.strptime(
                    row["gametime"], "%H:%M"
                ).time()

                eastern = pytz.timezone("America/New_York")

                kickoff = datetime.combine(
                    game_date,
                    game_time
                )

                kickoff = eastern.localize(kickoff)

            # Determine status
            if pd.isna(row["home_score"]) and pd.isna(row["away_score"]):
                status = Game.Status.SCHEDULED
                home_score = None
                away_score = None
            else:
                status = Game.Status.FINAL
                home_score = row["home_score"]
                away_score = row["away_score"]

            # Create or update game
            game, created = Game.objects.update_or_create(
                season=row["season"],
                week=row["week"],
                home_team=home_team,
                away_team=away_team,
                defaults={
                    "stadium": row["stadium"],
                    "home_score": home_score,
                    "away_score": away_score,
                    "kickoff": kickoff,
                    "status": status,
                    "game_type": game_type,
                },
            )

            if created:
                created_games += 1
            else:
                updated_games += 1

        # Summary
        self.stdout.write(
            self.style.SUCCESS(
                f"Schedule import complete.\n"
                f"Created games: {created_games}\n"
                f"Updated games: {updated_games}\n"
                f"Skipped games: {skipped_games}"
            )
        )