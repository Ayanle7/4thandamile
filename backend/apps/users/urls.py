from rest_framework.routers import DefaultRouter
from .views import UserViewSet, RegisterView
from django.urls import path  # not rest_framework.urlpatterns.path

router = DefaultRouter()
router.register(r'', UserViewSet, basename='user') 

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    
]

# ✅ Append router URLs to the list, don’t overwrite
urlpatterns += router.urls