from django.urls import path
from .views import (
    OrderCreateView, MyOrdersListView,
    AdminOrderListView, AdminOrderDetailView,
    AdminOrderStatusUpdateView, AdminOrderNotesUpdateView,
)

urlpatterns = [
    path("", OrderCreateView.as_view(), name="order-create"),
    path("mine/", MyOrdersListView.as_view(), name="my-orders"),

    path("admin/orders/", AdminOrderListView.as_view(), name="admin-orders"),
    path("admin/orders/<int:pk>/", AdminOrderDetailView.as_view(), name="admin-order-detail"),
    path("admin/orders/<int:pk>/status/", AdminOrderStatusUpdateView.as_view(), name="admin-order-status"),
    path("admin/orders/<int:pk>/notes/", AdminOrderNotesUpdateView.as_view(), name="admin-order-notes"),
]
