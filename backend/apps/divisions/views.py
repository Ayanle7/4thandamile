from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from apps.divisions.models import Division
from apps.divisions.serializer import DivisionSerializer


class DivisionViewSet(viewsets.ModelViewSet):
    queryset = Division.objects.all().prefetch_related("teams")
    serializer_class = DivisionSerializer

    permission_classes = [IsAuthenticatedOrReadOnly] # at a production permission_classes = [IsAdminOrReadOnly]

    