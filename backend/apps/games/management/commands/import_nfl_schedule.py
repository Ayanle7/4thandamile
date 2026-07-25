# apps/games/management/commands/import_nfl_schedule.py
from django.core.management.base import BaseCommand
import nfl_data_py as nfl
from apps.teams.models import Team


class Command(BaseCommand):
    help = "Fetches NFL schedule data"

    def add_arguments(self, parser):
        parser.add_argument("--season", type=int, required=True)

    def handle(self, *args, **options):
        season = options["season"]
        
        # 1. Fetch schedule

        self.stdout.write(f"Fetching schedule for {season}...")
        schedule = nfl.import_schedules([season])

        
        # 2. Define game_type mapping
        GAME_TYPE_MAP = { 'REG': 'regular_season', 'WK':'wildcard_weekend', 'DIV': 'divisional_round', 
                         'CON': 'conference_championship', 'SB': 'super_bowl'}
        
        # 3. Track counters (created, skipped)
        created_games = 0
        updated_games = 0
        skipped_games = 0
       
        
        # 4. Loop through each row
        for _, row in schedule.iterrows():
            
            home_team = Team.objects.get(abbreviation=row["home_team"])
            away_team = Team.objects.get(abbreviation=row["away_team"])

            pass