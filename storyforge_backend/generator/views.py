import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import StoryRequestSerializer, StoryResponseSerializer
from .services import generate_plot, generate_palette
import logging

logger = logging.getLogger(__name__)

class GenerateStoryView(APIView):
    def post(self, request):
        serializer = StoryRequestSerializer(data=request.data)
        if serializer.is_valid():
            keyword = serializer.validated_data.get('keyword', '')
            genre = serializer.validated_data.get('genre')
            try:
                plot = generate_plot(keyword, genre)
                palette = generate_palette(genre)
                response_serializer = StoryResponseSerializer({
                    'plot': plot,
                    'palette': palette
                })
                return Response(response_serializer.data, status=status.HTTP_200_OK)
            except Exception as e:
                logger.error(f"Generation error: {e}")
                return Response({"error": "Ошибка генерации. Попробуйте позже."},
                                status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class SearchBooksView(APIView):
    def get(self, request):
        query = request.GET.get('q', '').strip()
        if not query:
            return Response({'error': 'Empty query'}, status=status.HTTP_400_BAD_REQUEST)

        url = f"https://openlibrary.org/search.json?q={query}&limit=12"
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            data = response.json()

            books = []
            for doc in data.get('docs', []):
                cover_id = doc.get('cover_i')
                cover_url = f"https://covers.openlibrary.org/b/id/{cover_id}-M.jpg" if cover_id else None

                books.append({
                    'id': doc.get('key', '').replace('/works/', ''),
                    'title': doc.get('title', 'Без названия'),
                    'authors': [{'name': author} for author in doc.get('author_name', ['Неизвестен'])],
                    'cover_image': cover_url,
                    'formats': {
                        'text/html': f"https://openlibrary.org{doc.get('key', '')}"
                    }
                })

            return Response({
                'count': len(books),
                'results': books
            }, status=status.HTTP_200_OK)

        except Exception as e:
            logger.error(f"Error fetching books: {e}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)