from rest_framework import generics
from .models import Product
from .serializer import ProductSerializer
from permissions.permissions import IsAdmin

class ProductListView(generics.ListAPIView):
    queryset = Product.objects.filter(is_active=True).order_by("-created_at")
    serializer_class = ProductSerializer

class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer
    lookup_field = "id"

class AdminProductListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAdmin]
    serializer_class = ProductSerializer
    def get_queryset(self):
        qs = Product.objects.all().order_by("-created_at")
        q = self.request.query_params.get("q")
        return qs.filter(name__icontains=q) if q else qs

class AdminProductRetrieveUpdateDeleteView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAdmin]
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
