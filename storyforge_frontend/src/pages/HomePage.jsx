import React from 'react';
import { Link } from 'react-router-dom';
import { FaMagic, FaBookOpen, FaHeart } from 'react-icons/fa';

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-emoji">✨</span> StoryForge
          </h1>
          <p className="hero-subtitle">
            Где рождаются сюжеты и живут книги
          </p>
          <p className="hero-description">
            StoryForge — это пространство для творцов. Генерируйте уникальные завязки с помощью ИИ,
            находите вдохновение в классической литературе и создавайте свои миры.
          </p>
          <div className="hero-buttons">
            <Link to="/generator" className="btn-primary">
              <FaMagic /> Создать сюжет
            </Link>
            <Link to="/library" className="btn-secondary">
              <FaBookOpen /> Открыть библиотеку
            </Link>
          </div>
        </div>
        <div className="hero-illustration">
          <div className="floating-card">📖✨</div>
          <div className="floating-card delay-1">🎭🌟</div>
          <div className="floating-card delay-2">📚💫</div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <FaMagic className="feature-icon" />
          <h3>Генератор сюжетов</h3>
          <p>ИИ придумывает уникальные завязки по ключевому слову или жанру. Творите без границ!</p>
        </div>
        <div className="feature-card">
          <FaBookOpen className="feature-icon" />
          <h3>Библиотека книг</h3>
          <p>Ищите книги по названию или автору. Открывайте новые истории и вдохновляйтесь.</p>
        </div>
        <div className="feature-card">
          <FaHeart className="feature-icon" />
          <h3>Цветовые палитры</h3>
          <p>Подбираем гармоничные цвета для вашего проекта — от фэнтези до киберпанка.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;