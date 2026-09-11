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
            Team(
                name="Ravens",
                abbreviation="BAL",
                city="Baltimore",
                primary_color="#241773",
                division=division_map[("AFC", "North")],
            ),

            Team(
                name="Bengals",
                abbreviation="CIN",
                city="Cincinnati",
                primary_color="#FB4F14",
                division=division_map[("AFC", "North")],
            ),

            Team(
                name="Steelers",
                abbreviation="PIT",
                city="Pittsburgh",
                primary_color="#FFB612",
                division=division_map[("AFC", "North")],
            ),

            Team(
                name="Browns",
                abbreviation="CLE",
                city="Cleveland",
                primary_color="#311D00",
                division=division_map[("AFC", "North")],
            ),


            # AFC SOUTH
            Team(
                name="Jaguars",
                abbreviation="JAX",
                city="Jacksonville",
                primary_color="#101820",
                division=division_map[("AFC", "South")],
            ),

            Team(
                name="Titans",
                abbreviation="TEN",
                city="Tennessee",
                primary_color="#0C2340",
                division=division_map[("AFC", "South")],
            ),

            Team(
                name="Colts",
                abbreviation="IND",
                city="Indianapolis",
                primary_color="#002C5F",
                division=division_map[("AFC", "South")],
            ),

            Team(
                name="Texans",
                abbreviation="HOU",
                city="Houston",
                primary_color="#03202F",
                division=division_map[("AFC", "South")],
            ),


            # AFC EAST
            Team(
                name="Bills",
                abbreviation="BUF",
                city="Buffalo",
                primary_color="#00338D",
                division=division_map[("AFC", "East")],
            ),

            Team(
                name="Dolphins",
                abbreviation="MIA",
                city="Miami",
                primary_color="#008E97",
                division=division_map[("AFC", "East")],
            ),

            Team(
                name="Jets",
                abbreviation="NYJ",
                city="New York",
                primary_color="#125740",
                division=division_map[("AFC", "East")],
            ),

            Team(
                name="Patriots",
                abbreviation="NE",
                city="New England",
                primary_color="#002244",
                division=division_map[("AFC", "East")],
            ),


            # AFC WEST
            Team(
                name="Chiefs",
                abbreviation="KC",
                city="Kansas City",
                primary_color="#E31837",
                division=division_map[("AFC", "West")],
            ),

            Team(
                name="Broncos",
                abbreviation="DEN",
                city="Denver",
                primary_color="#FB4F14",
                division=division_map[("AFC", "West")],
            ),

            Team(
                name="Raiders",
                abbreviation="LV",
                city="Las Vegas",
                primary_color="#A5ACAF",
                division=division_map[("AFC", "West")],
            ),

            Team(
                name="Chargers",
                abbreviation="LAC",
                city="Los Angeles",
                primary_color="#0080C6",
                division=division_map[("AFC", "West")],
            ),


            # NFC NORTH
            Team(
                name="Vikings",
                abbreviation="MIN",
                city="Minnesota",
                primary_color="#4F2683",
                division=division_map[("NFC", "North")],
            ),

            Team(
                name="Packers",
                abbreviation="GB",
                city="Green Bay",
                primary_color="#203731",
                division=division_map[("NFC", "North")],
            ),

            Team(
                name="Bears",
                abbreviation="CHI",
                city="Chicago",
                primary_color="#0B162A",
                division=division_map[("NFC", "North")],
            ),

            Team(
                name="Lions",
                abbreviation="DET",
                city="Detroit",
                primary_color="#0076B6",
                division=division_map[("NFC", "North")],
            ),


            # NFC SOUTH
            Team(
                name="Buccaneers",
                abbreviation="TB",
                city="Tampa Bay",
                primary_color="#D50A0A",
                division=division_map[("NFC", "South")],
            ),

            Team(
                name="Saints",
                abbreviation="NO",
                city="New Orleans",
                primary_color="#D3BC8D",
                division=division_map[("NFC", "South")],
            ),

            Team(
                name="Falcons",
                abbreviation="ATL",
                city="Atlanta",
                primary_color="#A71930",
                division=division_map[("NFC", "South")],
            ),

            Team(
                name="Panthers",
                abbreviation="CAR",
                city="Carolina",
                primary_color="#0085CA",
                division=division_map[("NFC", "South")],
            ),


            # NFC EAST
            Team(
                name="Eagles",
                abbreviation="PHI",
                city="Philadelphia",
                primary_color="#004C54",
                division=division_map[("NFC", "East")],
            ),

            Team(
                name="Cowboys",
                abbreviation="DAL",
                city="Dallas",
                primary_color="#041E42",
                division=division_map[("NFC", "East")],
            ),

            Team(
                name="Giants",
                abbreviation="NYG",
                city="New York",
                primary_color="#0B2265",
                division=division_map[("NFC", "East")],
            ),

            Team(
                name="Commanders",
                abbreviation="WAS",
                city="Washington",
                primary_color="#5A1414",
                division=division_map[("NFC", "East")],
            ),


            # NFC WEST
            Team(
                name="49ers",
                abbreviation="SF",
                city="San Francisco",
                primary_color="#AA0000",
                division=division_map[("NFC", "West")],
            ),

            Team(
                name="Seahawks",
                abbreviation="SEA",
                city="Seattle",
                primary_color="#002244",
                division=division_map[("NFC", "West")],
            ),

            Team(
                name="Rams",
                abbreviation="LA",
                city="Los Angeles",
                primary_color="#003594",
                division=division_map[("NFC", "West")],
            ),

            Team(
                name="Cardinals",
                abbreviation="ARI",
                city="Arizona",
                primary_color="#97233F",
                division=division_map[("NFC", "West")],
            ),
        ]

        Team.objects.bulk_create(teams)

        self.stdout.write(
            self.style.SUCCESS("32 NFL teams seeded successfully")
        )