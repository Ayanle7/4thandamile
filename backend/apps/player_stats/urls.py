from rest_framework.routers import DefaultRouter
from apps.player_stats.views import PlayerStatsViewSet

router = DefaultRouter()
router.register(r'player_stats', PlayerStatsViewSet, basename='player_stats')

urlpatterns = router.urls