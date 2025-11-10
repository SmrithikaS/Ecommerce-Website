from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import Order
from .serializer import OrderSerializer
from permissions.permissions import IsAdmin

class OrderCreateView(generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer

class MyOrdersListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer
    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).order_by("-created_at")

class AdminOrderListView(generics.ListAPIView):
    permission_classes = [IsAdmin]
    serializer_class = OrderSerializer
    def get_queryset(self):
        qs = Order.objects.all().order_by("-created_at")
        status_q = self.request.query_params.get("status")
        q = self.request.query_params.get("q")
        if status_q: qs = qs.filter(status=status_q)
        if q: qs = qs.filter(id__icontains=q)
        return qs

class AdminOrderDetailView(generics.RetrieveAPIView):
    permission_classes = [IsAdmin]
    serializer_class = OrderSerializer
    queryset = Order.objects.all()

class AdminOrderStatusUpdateView(generics.UpdateAPIView):
    permission_classes = [IsAdmin]
    serializer_class = OrderSerializer
    queryset = Order.objects.all()
    def patch(self, request, *args, **kwargs):
        order = self.get_object()
        new_status = request.data.get("status")
        if new_status not in [c for c, _ in Order.Status.choices]:
            return Response({"detail": "Invalid status"}, status=status.HTTP_400_BAD_REQUEST)
        order.status = new_status; order.save()
        return Response(OrderSerializer(order).data)

class AdminOrderNotesUpdateView(generics.UpdateAPIView):
    permission_classes = [IsAdmin]
    serializer_class = OrderSerializer
    queryset = Order.objects.all()
    def patch(self, request, *args, **kwargs):
        order = self.get_object()
        order.admin_notes = request.data.get("admin_notes", "")
        order.save()
        return Response(OrderSerializer(order).data)
