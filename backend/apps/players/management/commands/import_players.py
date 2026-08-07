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

        ACTIVE_STATUSES = ["ACT", "INA", "RES", "PUP"]

        rosters = rosters[
            rosters["status"].isin(ACTIVE_STATUSES)
        ]

        created = 0
        skipped = 0


        for _, row in rosters.iterrows():

            try:
                home_team = Team.objects.get(abbreviation=row["home_team"]])
                away_team = Team.objects.get(abbreviation=row["away_team"])



        self.stdout.write(self.style.SUCCESS(
            f"Import complete. Created: {created}, Skipped: {skipped}"
        ))


        print(rosters.columns)
        print(rosters["status"].unique())
        print(rosters["position"].unique())
        print(rosters.head())
        print(rosters['height'].iloc[0])
        print(rosters['birth_date'].iloc[0])
        print(rosters['college'].iloc[0])
        print(rosters['headshot_url'].iloc[0])
        print(rosters['height'].iloc[0])
        

    