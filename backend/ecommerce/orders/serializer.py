from rest_framework import serializers
from .models import Order, OrderItem
from products.serializer import ProductSerializer
from products.models import Product

class OrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all(), source="product", write_only=True)
    class Meta:
        model = OrderItem
        fields = ("id", "product", "product_id", "qty", "price")

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    class Meta:
        model = Order
        fields = ("id","user","status","total","shipping_name","shipping_address","created_at","updated_at","items","admin_notes")
        read_only_fields = ("id","user","status","total","created_at","updated_at")
    def create(self, validated_data):
        items_data = validated_data.pop("items", [])
        user = self.context["request"].user
        order = Order.objects.create(user=user, status=Order.Status.PENDING, **validated_data)
        total = 0
        for item in items_data:
            product = item["product"]; qty = item["qty"]; price = product.price
            OrderItem.objects.create(order=order, product=product, qty=qty, price=price)
            total += price * qty
        order.total = total; order.save()
        return order
