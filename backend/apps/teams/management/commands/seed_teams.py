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
                 division=division_map[("AFC", "North")],
                 logo="logos/ravens.png", primary_color="#241773"),

            Team(name="Bengals", abbreviation="CIN", city="Cincinnati",
                 division=division_map[("AFC", "North")],
                 logo="logos/bengals.png", primary_color="#FB4F14"),

            Team(name="Steelers", abbreviation="PIT", city="Pittsburgh",
                 division=division_map[("AFC", "North")],
                 logo="logos/steelers.png", primary_color="#FFB612"),

            Team(name="Browns", abbreviation="CLE", city="Cleveland",
                 division=division_map[("AFC", "North")],
                 logo="logos/browns.png", primary_color="#311D00"),


            # AFC SOUTH
            Team(name="Jaguars", abbreviation="JAX", city="Jacksonville",
                 division=division_map[("AFC", "South")],
                 logo="logos/jaguars.png", primary_color="#006778"),

            Team(name="Titans", abbreviation="TEN", city="Tennessee",
                 division=division_map[("AFC", "South")],
                 logo="logos/titans.png", primary_color="#4B92DB"),

            Team(name="Colts", abbreviation="IND", city="Indianapolis",
                 division=division_map[("AFC", "South")],
                 logo="logos/colts.png", primary_color="#002C5F"),

            Team(name="Texans", abbreviation="HOU", city="Houston",
                 division=division_map[("AFC", "South")],
                 logo="logos/texans.png", primary_color="#03202F"),


            # AFC EAST
            Team(name="Bills", abbreviation="BUF", city="Buffalo",
                 division=division_map[("AFC", "East")],
                 logo="logos/bills.png", primary_color="#00338D"),

            Team(name="Dolphins", abbreviation="MIA", city="Miami",
                 division=division_map[("AFC", "East")],
                 logo="logos/dolphins.png", primary_color="#008E97"),

            Team(name="Jets", abbreviation="NYJ", city="New York",
                 division=division_map[("AFC", "East")],
                 logo="logos/jets.png", primary_color="#125740"),

            Team(name="Patriots", abbreviation="NE", city="New England",
                 division=division_map[("AFC", "East")],
                 logo="logos/patriots.png", primary_color="#002244"),


            # AFC WEST
            Team(name="Chiefs", abbreviation="KC", city="Kansas City",
                 division=division_map[("AFC", "West")],
                 logo="logos/chiefs.png", primary_color="#E31837"),

            Team(name="Broncos", abbreviation="DEN", city="Denver",
                 division=division_map[("AFC", "West")],
                 logo="logos/broncos.png", primary_color="#FB4F14"),

            Team(name="Raiders", abbreviation="LV", city="Las Vegas",
                 division=division_map[("AFC", "West")],
                 logo="logos/raiders.png", primary_color="#000000"),

            Team(name="Chargers", abbreviation="LAC", city="Los Angeles",
                 division=division_map[("AFC", "West")],
                 logo="logos/chargers.png", primary_color="#0072CE"),


            # NFC NORTH
            Team(name="Vikings", abbreviation="MIN", city="Minnesota",
                 division=division_map[("NFC", "North")],
                 logo="logos/vikings.png", primary_color="#4F2683"),

            Team(name="Packers", abbreviation="GB", city="Green Bay",
                 division=division_map[("NFC", "North")],
                 logo="logos/packers.png", primary_color="#203731"),

            Team(name="Bears", abbreviation="CHI", city="Chicago",
                 division=division_map[("NFC", "North")],
                 logo="logos/bears.png", primary_color="#0B162A"),

            Team(name="Lions", abbreviation="DET", city="Detroit",
                 division=division_map[("NFC", "North")],
                 logo="logos/lions.png", primary_color="#0076B6"),


            # NFC SOUTH
            Team(name="Buccaneers", abbreviation="TB", city="Tampa Bay",
                 division=division_map[("NFC", "South")],
                 logo="logos/buccaneers.png", primary_color="#D50A0A"),

            Team(name="Saints", abbreviation="NO", city="New Orleans",
                 division=division_map[("NFC", "South")],
                 logo="logos/saints.png", primary_color="#D3BC8D"),

            Team(name="Falcons", abbreviation="ATL", city="Atlanta",
                 division=division_map[("NFC", "South")],
                 logo="logos/falcons.png", primary_color="#A71930"),

            Team(name="Panthers", abbreviation="CAR", city="Carolina",
                 division=division_map[("NFC", "South")],
                 logo="logos/panthers.png", primary_color="#0085CA"),


            # NFC EAST
            Team(name="Eagles", abbreviation="PHI", city="Philadelphia",
                 division=division_map[("NFC", "East")],
                 logo="logos/eagles.png", primary_color="#004C54"),

            Team(name="Cowboys", abbreviation="DAL", city="Dallas",
                 division=division_map[("NFC", "East")],
                 logo="logos/cowboys.png", primary_color="#041E42"),

            Team(name="Giants", abbreviation="NYG", city="New York",
                 division=division_map[("NFC", "East")],
                 logo="logos/giants.png", primary_color="#0B2265"),

            Team(name="Commanders", abbreviation="WAS", city="Washington",
                 division=division_map[("NFC", "East")],
                 logo="logos/commanders.png", primary_color="#5A1414"),


            # NFC WEST
            Team(name="49ers", abbreviation="SF", city="San Francisco",
                 division=division_map[("NFC", "West")],
                 logo="logos/49ers.png", primary_color="#AA0000"),

            Team(name="Seahawks", abbreviation="SEA", city="Seattle",
                 division=division_map[("NFC", "West")],
                 logo="logos/seahawks.png", primary_color="#002244"),

            Team(name="Rams", abbreviation="LAR", city="Los Angeles",
                 division=division_map[("NFC", "West")],
                 logo="logos/rams.png", primary_color="#003594"),

            Team(name="Cardinals", abbreviation="ARI", city="Arizona",
                 division=division_map[("NFC", "West")],
                 logo="logos/cardinals.png", primary_color="#97233F"),
        ]

        Team.objects.bulk_create(teams)

        self.stdout.write(self.style.SUCCESS("32 NFL teams seeded successfully"))