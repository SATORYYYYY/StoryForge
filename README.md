# StoryForge — генератор сюжетов и поиск книг

StoryForge помогает писателям и сценаристам:  
- генерирует уникальные завязки с помощью Mistral AI  
- подбирает цветовую палитру для вдохновения  
- ищет книги 


## Запуск проекта

### 1. Бэкенд (Django)

```bash

Советую сразу запустить 2 терминала 

cd storyforge_backend

python -m venv venv
venv\Scripts\activate

# Установи зависимости
pip install -r requirements.txt

# Выполни миграции 
python manage.py migrate

# Запусти сервер
python manage.py runserver


2. Фронтенд (React)

В новом окне терминала:

cd storyforge_frontend

npm install

npm run dev