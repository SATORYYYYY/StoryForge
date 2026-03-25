from django.urls import path
from .views import GenerateStoryView, SearchBooksView

urlpatterns = [
    path('generate/', GenerateStoryView.as_view(), name='generate'),
    path('books/search/', SearchBooksView.as_view(), name='search_books'),
]