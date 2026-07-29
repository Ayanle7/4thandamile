from django.core.management.base import BaseCommand
import nfl_data_py as nfl
from apps.players.models import Player
import pandas as pd 

class Command(BaseCommand):
    help = "Imports NFL players"

    def handle(self, *args, **options):
        players = nfl.import_players()

        print(players.columns)