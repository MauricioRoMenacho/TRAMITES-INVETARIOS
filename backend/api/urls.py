from django.urls import path
from .views import *

urlpatterns = [
    path('health/', health),
    path('home/', home),
    path('create-storage/', create_storage),
    path('create-items/', create_items),
    path('list-items/', list_items),
    path('request-item/', request_item)
]