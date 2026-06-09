from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from apps.divisions.models import Division
from apps.divisions.serializer import DivisionSerializer


class DivisionViewSet(viewsets.ModelViewSet):
    queryset = Division.objects.all().prefetch_related("teams")
    serializer_class = DivisionSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = ["conference"]

    search_fields = ["region", "conference"]

    ordering_fields = ["region", "conference"]
    ordering = ["region"]  # default ordering