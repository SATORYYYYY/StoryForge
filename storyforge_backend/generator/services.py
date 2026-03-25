import requests
import random
from django.conf import settings

GENRES = {
    'fantasy': ['магия', 'древний артефакт', 'пророчество', 'королевство', 'эльфы', 'драконы'],
    'sci-fi': ['киберпанк', 'космос', 'ИИ', 'параллельные миры', 'андроиды', 'виртуальная реальность'],
    'romance': ['первая любовь', 'тайна', 'свадьба', 'расставание', 'встреча', 'чувства'],
    'detective': ['убийство', 'улики', 'детектив', 'заговор', 'тайна', 'расследование'],
    'adventure': ['клад', 'путешествие', 'древние руины', 'пираты', 'джунгли', 'сокровища'],
}

PLOT_TEMPLATES = [
    "В мире, где {theme}, главный герой обнаруживает {secret}. Теперь ему предстоит {task}.",
    "Когда {theme} угрожает всему живому, только {protagonist} может {action}.",
    "История о том, как {character} встретил {theme} и это изменило всё.",
    "В {setting} {protagonist} вынужден {dilemma}, чтобы спасти {stake}.",
]

PALETTES = {
    'fantasy': ['#6C63FF', '#A67CFF', '#D9A7FF', '#FFD6FF', '#E8C7FF'],
    'sci-fi': ['#0A0F1F', '#1E2A5E', '#3A6B8E', '#7EC8E0', '#C0E0FF'],
    'romance': ['#FADADD', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7'],
    'detective': ['#2C2C2C', '#4A4A4A', '#7E7E7E', '#B4B4B4', '#E0E0E0'],
    'adventure': ['#2D5F3E', '#6B8C42', '#E6B422', '#C47E3A', '#A6521E'],
}


def call_mistral(prompt):
    if not hasattr(settings, 'MISTRAL_API_KEY') or not settings.MISTRAL_API_KEY:
        print("Mistral AI: API ключ не настроен")
        return None

    url = "https://api.mistral.ai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {settings.MISTRAL_API_KEY}",
        "Content-Type": "application/json"
    }
    data = {
        "model": "mistral-small-latest", 
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.7,
        "max_tokens": 500
    }
    try:
        response = requests.post(url, headers=headers, json=data, timeout=30)
        response.raise_for_status()
        result = response.json()
        return result['choices'][0]['message']['content']
    except Exception as e:
        print(f"Mistral API error: {e}")
        return None


def generate_plot(keyword, genre=None):
    if keyword and genre:
        prompt = f"Придумай уникальную завязку сюжета для жанра '{genre}' с ключевым словом '{keyword}'. Ответ должен быть кратким, 2-3 предложения."
    elif keyword:
        prompt = f"Придумай уникальную завязку сюжета с ключевым словом '{keyword}'. Ответ должен быть кратким, 2-3 предложения."
    elif genre:
        prompt = f"Придумай уникальную завязку сюжета для жанра '{genre}'. Ответ должен быть кратким, 2-3 предложения."
    else:
        prompt = "Придумай случайную интересную завязку сюжета. Ответ должен быть кратким, 2-3 предложения."

    plot = call_mistral(prompt)
    if plot:
        return plot.strip()
    else:
        return _generate_plot_fallback(keyword, genre)


def _generate_plot_fallback(keyword, genre=None):
    if genre and genre in GENRES:
        theme = random.choice(GENRES[genre])
    else:
        theme = keyword if keyword else "неожиданное событие"

    secret = random.choice(["забытую тайну", "древнее пророчество", "смертельную опасность", "невероятную силу"])
    task = random.choice(["преодолеть себя", "найти союзников", "раскрыть правду", "спасти мир"])
    protagonist = random.choice(["обычный человек", "бывший герой", "юный избранник", "загадочный странник"])
    action = random.choice(["рискнуть всем", "объединить врагов", "использовать древнюю магию", "совершить невозможное"])
    character = random.choice(["скромный библиотекарь", "отважная искательница приключений", "бывший преступник", "учёный-отшельник"])
    setting = random.choice(["постапокалиптическом мире", "магическом лесу", "футуристическом мегаполисе", "забытом храме"])
    dilemma = random.choice(["сделать трудный выбор", "нарушить закон", "довериться врагу", "пожертвовать собой"])
    stake = random.choice(["свою семью", "человечество", "любимого человека", "собственную душу"])

    template = random.choice(PLOT_TEMPLATES)
    plot = template.format(
        theme=theme, secret=secret, task=task,
        protagonist=protagonist, action=action,
        character=character, setting=setting,
        dilemma=dilemma, stake=stake
    )
    return plot


def generate_palette(genre=None):
    if genre and genre in PALETTES:
        return PALETTES[genre]
    all_colors = []
    for pal in PALETTES.values():
        all_colors.extend(pal)
    return random.sample(all_colors, 5)