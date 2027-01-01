from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

def home(request):
    return JsonResponse({
        "message": "Welcome to ShopSphere API",
        "status": "Backend is running"
    })

urlpatterns = [
    path('', home, name='home'),
    path('admin/', admin.site.urls),

    path('api/', include('store.urls')),

    path('api/auth/token/', TokenObtainPairView.as_view(),
         name='token_obtain_pair'),

    path('api/auth/token/refresh/', TokenRefreshView.as_view(),
         name='token_refresh'),
]