from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def health(request):
    return Response({"status": "ok", "backend": "django" })
# Create your views here.

@api_view(['GET'])
def home(request):
    return Response({"message": "Welcome to the Inventory Management API"})

@api_view(['GET'])
def create_storage(request):
    return Response({"message": "Storage created successfully"})

@api_view(['GET'])
def create_items(request):
    return Response({"message": "Items created successfully"})

@api_view(['GET'])
def list_items(request):
    return Response({"items": []})

@api_view(['GET'])
def request_item(request):
    return Response({"message": "Item request submitted successfully"})