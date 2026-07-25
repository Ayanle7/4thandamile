# apps/games/management/commands/import_nfl_schedule.py
from django.core.management.base import BaseCommand
import nfl_data_py as nfl


class Command(BaseCommand):
    help = "Fetches NFL schedule data"

    def add_arguments(self, parser):
        parser.add_argument("--season", type=int, required=True)

    def handle(self, *args, **options):
        season = options["season"]

        self.stdout.write(f"Fetching the {season} NFL schedule...")
        schedule = nfl.import_schedules([season])

        self.stdout.write(str(schedule.columns.tolist()))
        self.stdout.write(f"Game types: {schedule['game_type'].unique().tolist()}")
        self.stdout.write(f"Game day: {schedule['gameday'].unique().tolist()}")
        self.stdout.write(f"Home team: {schedule['home_team'].unique().tolist()}")
        self.stdout.write(self.style.SUCCESS(
            f"Fetched {len(schedule)} games."
    ))