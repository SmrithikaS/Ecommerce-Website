from django.urls import path
from .views import (
    ProductListView, ProductDetailView,
    AdminProductListCreateView, AdminProductRetrieveUpdateDeleteView,
)

urlpatterns = [
    path("", ProductListView.as_view(), name="product-list"),
    path("<int:id>/", ProductDetailView.as_view(), name="product-detail"),
    path("admin/products/", AdminProductListCreateView.as_view(), name="admin-product-list-create"),
    path("admin/products/<int:pk>/", AdminProductRetrieveUpdateDeleteView.as_view(), name="admin-product-rud"),
]
