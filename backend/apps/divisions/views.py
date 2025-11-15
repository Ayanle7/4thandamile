from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import Http404
from .models import Division
from .serializer import DivisionSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.authentication import JWTAuthentication 

class DivisionListApi(APIView):
     # Remove these for public testing
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        divisions = Division.objects.all()
        serializer = DivisionSerializer(divisions, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    def post(self, request):
        serializer = DivisionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    


class DivisionDetailApi(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def get_object(self, division_id):
        try:
            return Division.objects.get(id=division_id)
        except Division.DoesNotExist:
            raise Http404
    
    def get(self, request, division_id):
        division = self.get_object(division_id)
        serializer = DivisionSerializer(division)
        return Response(serializer.data)
    
    def put(self, request, division_id):
        division = self.get_object(division_id)
        serializer = DivisionSerializer(division, data=request.data, partial=True )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST )
    
    def delete(self, request, division_id):
        division = self.get_object(division_id)
        division.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    

