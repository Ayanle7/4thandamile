from django.core.management.base import BaseCommand
from django.db import transaction

import nfl_data_py as nfl
import pandas as pd

from apps.players.models import Player
from apps.teams.models import Team


class Command(BaseCommand):
    help = "Synchronises NFL players"

    def add_arguments(self, parser):
        parser.add_argument("--season", type=int, required=True)

    @transaction.atomic
    def handle(self, *args, **options):
        season = options["season"]

        rosters = nfl.import_seasonal_rosters([season])

        ROSTER_STATUSES = ["ACT", "INA", "RES", "PUP"]

        rosters = rosters[
            rosters["status"].isin(ROSTER_STATUSES)
        ]

        TEAM_ABBREVIATION_MAP = {
            "AZ": "ARI",
        }

        created = 0
        updated = 0
        skipped = 0

        imported_player_ids = set()

        for _, row in rosters.iterrows():

            player_id = row["player_id"]

            if pd.isna(player_id):
                skipped += 1
                continue

            player_id = str(player_id)
            imported_player_ids.add(player_id)

            team_abbreviation = TEAM_ABBREVIATION_MAP.get(
                row["team"],
                row["team"]
            )

            try:
                team = Team.objects.get(
                    abbreviation=team_abbreviation
                )
            except Team.DoesNotExist:
                self.stdout.write(
                    self.style.WARNING(
                        f"Team {team_abbreviation} not found. "
                        f"Skipping player {player_id}."
                    )
                )
                skipped += 1
                continue

            height = (
                int(row["height"])
                if pd.notna(row["height"])
                else None
            )

            birth_date = (
                pd.to_datetime(row["birth_date"]).date()
                if pd.notna(row["birth_date"])
                else None
            )

            jersey_number = (
                int(row["jersey_number"])
                if pd.notna(row["jersey_number"])
                else None
            )

            is_active = row["status"] == "ACT"

            _, created_flag = Player.objects.update_or_create(
                nfl_player_id=player_id,
                defaults={
                    "first_name": row["first_name"],
                    "last_name": row["last_name"],
                    "position": row["position"],
                    "height": height,
                    "birth_date": birth_date,
                    "is_active": is_active,
                    "team": team,
                    "jersey_number": jersey_number,
                    "college": (
                        row["college"]
                        if pd.notna(row["college"])
                        else None
                    ),
                    "headshot_url": (
                        row["headshot_url"]
                        if pd.notna(row["headshot_url"])
                        else None
                    ),
                }
            )

            if created_flag:
                created += 1
            else:
                updated += 1

        # Players no longer present in this roster dataset
        missing_players = Player.objects.exclude(
            nfl_player_id__in=imported_player_ids
        )

        deactivated = missing_players.update(
            is_active=False,
            team=None,
        )

        self.stdout.write(
            self.style.SUCCESS(
                f"Sync complete. "
                f"Created: {created}, "
                f"Updated: {updated}, "
                f"Deactivated: {deactivated}, "
                f"Skipped: {skipped}"
            )
        )



        

    