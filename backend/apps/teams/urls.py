from django.urls import path
from apps.teams.views import TeamListApi, TeamDetailApi

urlpatterns = [
    path('teams/', TeamListApi.as_view()),             # GET all, POST new
    path('teams/<int:team_id>/', TeamDetailApi.as_view())  # GET, PUT, PATCH, DELETE one
]