from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ("id","username","email","password")
    def validate_password(self, value):
        validate_password(value); return value
    def create(self, vd):
        u = User(username=vd["username"], email=vd.get("email",""))
        u.set_password(vd["password"]); u.save(); return u

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id","username","email","role")
