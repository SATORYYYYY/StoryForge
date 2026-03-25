from rest_framework import serializers

class StoryRequestSerializer(serializers.Serializer):
    keyword = serializers.CharField(required=False, allow_blank=True)
    genre = serializers.ChoiceField(choices=['fantasy', 'sci-fi', 'romance', 'detective', 'adventure'], required=False)

class StoryResponseSerializer(serializers.Serializer):
    plot = serializers.CharField()
    palette = serializers.ListField(child=serializers.CharField())