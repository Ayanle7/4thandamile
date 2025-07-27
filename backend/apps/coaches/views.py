from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import Http404
from .models import Coach
from .serializer import CoachSerializer



class CoachListApi(APIView):
    def get(self, request):
        coach = Coach.objects.all()
        serializer = CoachSerializer(coach, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    def post(self, request):
        serializer = CoachSerializer(dat=request.data)
        if serializer.is_valid:
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)




class CoachDetailApi(APIView):
    pass
