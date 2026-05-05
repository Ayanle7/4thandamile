from rest_framework.routers import DefaultRouter
from apps.stats.views import StatViewSet

router = DefaultRouter()
router.register(r'stats', StatViewSet, basename='stat')

urlpatterns = router.urls