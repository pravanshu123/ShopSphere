from django.urls import path
from .views import RegisterView, ProductListView, ProductDetailView, OrderListCreateView

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="register"),
    path("products/", ProductListView.as_view(), name="products"),
    path("products/<int:pk>/", ProductDetailView.as_view(), name="product-detail"),
    path("orders/", OrderListCreateView.as_view(), name="orders"),
]
