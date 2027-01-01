from decimal import Decimal
from django.db import transaction
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Product, Order, OrderItem
from .serializers import RegisterSerializer, ProductSerializer, OrderSerializer

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class ProductListView(generics.ListAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]
    def get_queryset(self):
        qs = Product.objects.filter(is_active=True, stock__gt=0)
        category = self.request.query_params.get("category")
        search = self.request.query_params.get("search")
        if category and category != "All":
            qs = qs.filter(category__iexact=category)
        if search:
            qs = qs.filter(name__icontains=search)
        return qs

class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

class OrderListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user).prefetch_related("items", "items__product")
        return Response(OrderSerializer(orders, many=True).data)

    @transaction.atomic
    def post(self, request):
        full_name = request.data.get("full_name", "").strip()
        address = request.data.get("address", "").strip()
        phone = request.data.get("phone", "").strip()
        items = request.data.get("items", [])
        if not full_name or not address or not phone or not items:
            return Response({"detail": "Name, address, phone and cart items are required."},
                            status=status.HTTP_400_BAD_REQUEST)
        order_lines = []
        total = Decimal("0.00")
        for line in items:
            try:
                product = Product.objects.select_for_update().get(
                    pk=int(line["product_id"]), is_active=True
                )
                quantity = int(line["quantity"])
            except (KeyError, TypeError, ValueError, Product.DoesNotExist):
                return Response({"detail": "One of the products is invalid."},
                                status=status.HTTP_400_BAD_REQUEST)
            if quantity < 1 or product.stock < quantity:
                return Response({"detail": f"Insufficient stock for {product.name}."},
                                status=status.HTTP_400_BAD_REQUEST)
            total += product.price * quantity
            order_lines.append((product, quantity))
        order = Order.objects.create(
            user=request.user, full_name=full_name, address=address,
            phone=phone, total=total
        )
        for product, quantity in order_lines:
            OrderItem.objects.create(order=order, product=product,
                                     quantity=quantity, unit_price=product.price)
            product.stock -= quantity
            product.save(update_fields=["stock"])
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
