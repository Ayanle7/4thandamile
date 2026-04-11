from django.urls import path
from apps.players.views import PlayerDetailApi, PlayerListApi

urlpatterns = [
    path('players/', PlayerListApi.as_view()),             # GET all, POST new
    path('players/<int:players_id>/', PlayerDetailApi.as_view())  # GET, PUT, PATCH, DELETE one
]