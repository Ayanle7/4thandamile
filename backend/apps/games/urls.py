from django.urls import path
from .views import GameListApi, GameDetailApi

urlpatterns = [
    path('games/', GameListApi.as_view()),
    path('games/<int:game_id>/', GameDetailApi.as_view())
]