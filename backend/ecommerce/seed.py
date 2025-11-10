from django.contrib.auth import get_user_model
from products.models import Product  

User = get_user_model()


if not User.objects.filter(username="admin").exists():
    User.objects.create_user(
        username="admin",
        email="admin@example.com",
        password="Admin@12345",
        role="admin",  
    )



for i in range(1, 100):
    Product.objects.get_or_create(
        slug=f"sample-product-{i}",            
        defaults={
            "name": f"Sample Product {i}",
            "category": "General",
            "price": 99.99,
            "stock": 50,
            "image": "https://via.placeholder.com/300",
            "description": "Demo product",
            "is_active": True,
        },
    )
print("Seeded products")
