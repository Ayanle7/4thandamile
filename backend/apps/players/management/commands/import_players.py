from django.core.management.base import BaseCommand
import nfl_data_py as nfl
from apps.players.models import Player
import pandas as pd 
from apps.teams.models import Team

class Command(BaseCommand):
    help = "Imports NFL players"

    def add_arguments(self, parser):
        parser.add_argument("--season", type=int, required=True)

    def handle(self, *args, **options):
        season = options["season"]

        rosters = nfl.import_seasonal_rosters([season])

        ROSTER_STATUSES = ["ACT", "INA", "RES", "PUP"]

        rosters = rosters[
            rosters["status"].isin(ROSTER_STATUSES)
        ]

        TEAM_ABBREVIATION_MAP = {
                        'AZ': 'ARI',
                    }

        created = 0
        skipped = 0
        updated = 0

        for _, row in rosters.iterrows():

            team_abbreviation = TEAM_ABBREVIATION_MAP.get(
                row["team"],
                row["team"]
            )

            try:
                team = Team.objects.get(abbreviation=team_abbreviation)
            except Team.DoesNotExist:
                self.stdout.write(
                    f"Team {row['team']} not found, skipping"
                )
                skipped += 1
                continue

            height = int(row['height']) if pd.notna(row['height']) else None
            birth_date = pd.to_datetime(row['birth_date']).date() if pd.notna(row['birth_date']) else None
            
            is_active = row["status"] == "ACT"

            player, created_flag = Player.objects.update_or_create(
            nfl_player_id=row["player_id"],
                defaults={
                    "first_name": row["first_name"],
                    "last_name": row["last_name"],
                    "position": row["position"],
                    "height": height,
                    "birth_date": birth_date,
                    "is_active": is_active,
                    "team": team,
                    "jersey_number": int(row['jersey_number']) if pd.notna(row['jersey_number']) else None,
                    "college": row['college'] if pd.notna(row['college']) else None,
                    "headshot_url": row['headshot_url'] if pd.notna(row['headshot_url']) else None,

                }
            )
            if created_flag:
                created += 1
            else:
                updated += 1

        self.stdout.write(self.style.SUCCESS(
            f"Import complete. Created: {created}, Updated: {updated}, Skipped: {skipped}"
        ))



        

    