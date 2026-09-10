from django.db import models 
from django.db.models import Q, F
from apps.teams.models import Team
from apps.games.models import Game
from datetime import timedelta


class GameStats(models.Model):
        
        game = models.ForeignKey(
        Game,
        on_delete=models.PROTECT,
        related_name="game_stats"

        )

        team = models.ForeignKey(
            Team,
            on_delete=models.SET_NULL,
            null=True,
            blank=True,
            related_name="game_stats"
        )

        pass_completions = models.PositiveSmallIntegerField(default=0) 
        pass_attempts = models.PositiveSmallIntegerField(default=0)
        passing_yards = models.SmallIntegerField(default=0)
        passing_touchdowns = models.PositiveSmallIntegerField(default=0)
        interceptions_thrown = models.PositiveSmallIntegerField(default=0)
        times_sacked = models.PositiveSmallIntegerField(default=0)
        sack_yards_lost = models.SmallIntegerField(default=0)

        rush_attempts = models.PositiveSmallIntegerField(default=0)
        rushing_yards = models.SmallIntegerField(default=0)
        rushing_touchdowns = models.PositiveSmallIntegerField(default=0)
        fumbles_lost = models.PositiveSmallIntegerField(default=0)
        
        sacks = models.PositiveSmallIntegerField(default=0)
        interceptions = models.PositiveSmallIntegerField(default=0)
        forced_fumbles = models.PositiveSmallIntegerField(default=0)
        fumbles_recovered = models.PositiveSmallIntegerField(default=0)
        defensive_touchdowns = models.PositiveSmallIntegerField(default=0)

        field_goals_made = models.PositiveSmallIntegerField(default=0)
        field_goals_attempted = models.PositiveSmallIntegerField(default=0)
        extra_points_made = models.PositiveSmallIntegerField(default=0)
        extra_points_attempted = models.PositiveSmallIntegerField(default=0)
        punts = models.PositiveSmallIntegerField(default=0)
        punt_yards = models.PositiveSmallIntegerField(default=0)

        first_downs = models.PositiveSmallIntegerField(default=0)
        third_down_attempts = models.PositiveSmallIntegerField(default=0)
        third_down_conversions = models.PositiveSmallIntegerField(default=0)
        fourth_down_attempts = models.PositiveSmallIntegerField(default=0)
        fourth_down_conversions = models.PositiveSmallIntegerField(default=0)
        time_of_possession = models.DurationField(default=timedelta)
        red_zone_attempts = models.PositiveSmallIntegerField(default=0)
        red_zone_conversions = models.PositiveSmallIntegerField(default=0)
        penalties = models.PositiveSmallIntegerField(default=0)
        penalty_yards = models.PositiveSmallIntegerField(default=0)

        created = models.DateTimeField(auto_now_add=True)
        updated = models.DateTimeField(auto_now=True)


        class Meta:
            db_table = "game_stats"

            ordering = ['-game__season', '-game__week']
            constraints = [
                models.UniqueConstraint(
                    fields=["game", "team"],
                    name="unique_game_team_stat"
                ),

                models.CheckConstraint(

                    check=Q(pass_completions__lte=F('pass_attempts')),
                    name="game_stats_pass_attempts_cannot_exceed_pass_completions"
                    
                ),

                models.CheckConstraint(
                    check= Q(passing_touchdowns__lte=F('pass_attempts')),
                    name='game_stats_passing_touchdowns_cannot_exceed_pass_attempts'
                ),

                models.CheckConstraint(
                    check= Q(rushing_touchdowns__lte=F('rush_attempts')),
                    name = 'game_stats_rushing_touchdowns_cannot_exceed_rush_attempts'
                    
                
                ),

                models.CheckConstraint(

                    check = Q(field_goals_made__lte=F('field_goals_attempted')),
                    name="game_stats_field_goal_cannot_exceed_attempts"

                ),

                models.CheckConstraint(

                    check = Q(extra_points_made__lte=F('extra_points_attempted')),
                    name="game_stats_extra_points_cannot_exceed_attempts"
                ),

                models.CheckConstraint(

                    check =Q(third_down_conversions__lte=F('third_down_attempts')),
                    name='third_down_conversion_cannot_exceed_third_down_attempts'
                
                ),

                models.CheckConstraint(

                    check =Q(fourth_down_conversions__lte=F('fourth_down_attempts')),
                    name = 'fourth_down_conversions_cannot_exceed_fourth_down_attempts'
                
                ),

                models.CheckConstraint(
                    
                    check =Q(red_zone_conversions__lte=F('red_zone_attempts')),
                    name ='red_zone_conversions_cannot_exceed_red_zone_attempts'
                
                ),

            ]


            indexes = [
                models.Index(fields=['game']),
                models.Index(fields=['team']),
                models.Index(fields=['game', 'team']),
            ]


        def __str__(self):

            return f'{self.game} {self.team}'
        

