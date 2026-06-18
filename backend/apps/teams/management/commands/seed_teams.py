from django.core.management.base import BaseCommand
from apps.teams.models import Team
from apps.divisions.models import Division


class Command(BaseCommand):

    def handle(self, *args, **kwargs):

        if Team.objects.exists():
            self.stdout.write("Teams already seeded")
            return

        division_map = {
            (d.conference, d.region): d
            for d in Division.objects.all()
        }

        teams = [

            # AFC NORTH
            Team(name="Ravens", abbreviation="BAL", city="Baltimore",
                 division=division_map[("AFC", "North")]),

            Team(name="Bengals", abbreviation="CIN", city="Cincinnati",
                 division=division_map[("AFC", "North")]),

            Team(name="Steelers", abbreviation="PIT", city="Pittsburgh",
                 division=division_map[("AFC", "North")]),

            Team(name="Browns", abbreviation="CLE", city="Cleveland",
                 division=division_map[("AFC", "North")]),


            # AFC SOUTH
            Team(name="Jaguars", abbreviation="JAX", city="Jacksonville",
                 division=division_map[("AFC", "South")]),

            Team(name="Titans", abbreviation="TEN", city="Tennessee",
                 division=division_map[("AFC", "South")],
                 primary_color="#4B92DB"),

            Team(name="Colts", abbreviation="IND", city="Indianapolis",
                 division=division_map[("AFC", "South")],
                 primary_color="#002C5F"),

            Team(name="Texans", abbreviation="HOU", city="Houston",
                 division=division_map[("AFC", "South")],
                 primary_color="#03202F"),


            # AFC EAST
            Team(name="Bills", abbreviation="BUF", city="Buffalo",
                 division=division_map[("AFC", "East")],
                 primary_color="#00338D"),

            Team(name="Dolphins", abbreviation="MIA", city="Miami",
                 division=division_map[("AFC", "East")],
                 primary_color="#008E97"),

            Team(name="Jets", abbreviation="NYJ", city="New York",
                 division=division_map[("AFC", "East")],
                 primary_color="#125740"),

            Team(name="Patriots", abbreviation="NE", city="New England",
                 division=division_map[("AFC", "East")]),


            # AFC WEST
            Team(name="Chiefs", abbreviation="KC", city="Kansas City"),

            Team(name="Broncos", abbreviation="DEN", city="Denver",
                 division=division_map[("AFC", "West")]),

            Team(name="Raiders", abbreviation="LV", city="Las Vegas",
                 division=division_map[("AFC", "West")]),

            Team(name="Chargers", abbreviation="LAC", city="Los Angeles",
                 division=division_map[("AFC", "West")]),


            # NFC NORTH
            Team(name="Vikings", abbreviation="MIN", city="Minnesota",
                 division=division_map[("NFC", "North")]),

            Team(name="Packers", abbreviation="GB", city="Green Bay",
                 division=division_map[("NFC", "North")]),

            Team(name="Bears", abbreviation="CHI", city="Chicago",
                 division=division_map[("NFC", "North")]),

            Team(name="Lions", abbreviation="DET", city="Detroit",
                 division=division_map[("NFC", "North")]),


            # NFC SOUTH
            Team(name="Buccaneers", abbreviation="TB", city="Tampa Bay",
                 division=division_map[("NFC", "South")]),

            Team(name="Saints", abbreviation="NO", city="New Orleans",
                 division=division_map[("NFC", "South")]),

            Team(name="Falcons", abbreviation="ATL", city="Atlanta",
                 division=division_map[("NFC", "South")]),

            Team(name="Panthers", abbreviation="CAR", city="Carolina",
                 division=division_map[("NFC", "South")]),


            # NFC EAST
            Team(name="Eagles", abbreviation="PHI", city="Philadelphia",
                 division=division_map[("NFC", "East")]),

            Team(name="Cowboys", abbreviation="DAL", city="Dallas",
                 division=division_map[("NFC", "East")]),

            Team(name="Giants", abbreviation="NYG", city="New York",
                 division=division_map[("NFC", "East")]),

            Team(name="Commanders", abbreviation="WAS", city="Washington",
                 division=division_map[("NFC", "East")]),


            # NFC WEST
            Team(name="49ers", abbreviation="SF", city="San Francisco",
                 division=division_map[("NFC", "West")]),

            Team(name="Seahawks", abbreviation="SEA", city="Seattle",
                 division=division_map[("NFC", "West")]),

            Team(name="Rams", abbreviation="LAR", city="Los Angeles",
                 division=division_map[("NFC", "West")]),

            Team(name="Cardinals", abbreviation="ARI", city="Arizona",
                 division=division_map[("NFC", "West")]),
        ]

        Team.objects.bulk_create(teams)

        self.stdout.write(self.style.SUCCESS("32 NFL teams seeded successfully"))