from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import Http404
from .models import Coach
from .serializer import CoachSerializer


class CoachListApi(APIView):
    pass

class CoachDetailApi(APIView):
    pass