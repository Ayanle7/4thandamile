from django.urls import path
from .views import DivisionListApi, DivisionDetailApi

urlpatterns = [
    path('divisions/', DivisionListApi.as_view()),            

    path('divisions/<int:division_id>/', DivisionDetailApi.as_view())  
]