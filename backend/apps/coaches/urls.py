from django.urls import path
from .views import CoachListApi, CoachDetailApi

urlpatterns = [ 
    path('coaches/', CoachListApi.as_view()),
    path('coaches/<int:game_id>/', CoachDetailApi.as_view())
]