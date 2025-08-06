from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

# Create your views here.

@api_view(['GET'])
def home(request):
    """
    A simple view to return a welcome message.
    """
    return Response({"message": "Welcome to the API!"})

