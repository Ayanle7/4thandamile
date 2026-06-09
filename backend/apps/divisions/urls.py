from rest_framework.routers import DefaultRouter
from apps.divisions.views import DivisionViewSet


router = DefaultRouter()
router.register(r'divisions', DivisionViewSet, basename="division")

urlpatterns = router.urls