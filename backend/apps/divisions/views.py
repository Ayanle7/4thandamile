from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import Http404
from .models import Division
from .serializer import DivisionSerializer

class DivisionListApi(APIView):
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
    def get_object(self, division_id):
        try:
            return Division.objects.get(id=division_id)
        except Division.DoesNotExist:
            raise Http404
            
    

