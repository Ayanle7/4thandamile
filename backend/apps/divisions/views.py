from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Division
from .serializer import DivisionSerializer

class DivisionLisApi(APIView):
    def get(self, request):
        divisions = Division.objects.all()
        serializer = DivisionSerializer(divisions, many=True)