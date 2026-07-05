from rest_framework.routers import DefaultRouter
from apps.game_stats.views import GameStatsViewSet

router = DefaultRouter()
router.register(r'game_stats', GameStatsViewSet, basename='game_stats')

urlpatterns = router.urls