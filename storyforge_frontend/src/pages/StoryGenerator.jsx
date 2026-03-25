import React, { useState } from 'react';
import axios from 'axios';
import { FaFeatherAlt, FaPalette, FaSyncAlt } from 'react-icons/fa';

const StoryGenerator = () => {
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [animateIn, setAnimateIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    setAnimateIn(false);

    try {
      const response = await axios.post('http://localhost:8000/api/generate/', {
        keyword,
        genre: genre || undefined,
      });
      setResult(response.data);
      setTimeout(() => setAnimateIn(true), 50);
    } catch (err) {
      setError('Не удалось сгенерировать сюжет. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generator-page">
      <div className="generator-header">
        <h2><FaFeatherAlt /> Создай свою историю</h2>
        <p>Опиши ключевую идею или выбери жанр — нейросеть придумает завязку</p>
      </div>

      <form onSubmit={handleSubmit} className="generator-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="Например: киберпанк, первая любовь, древнее пророчество"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="form-input"
          />
        </div>
        <div className="input-group">
          <select value={genre} onChange={(e) => setGenre(e.target.value)} className="form-select">
            <option value="">Любой жанр</option>
            <option value="fantasy">Фэнтези</option>
            <option value="sci-fi">Научная фантастика</option>
            <option value="romance">Романтика</option>
            <option value="detective">Детектив</option>
            <option value="adventure">Приключения</option>
          </select>
        </div>
        <button type="submit" disabled={loading} className="generate-btn">
          {loading ? <><FaSyncAlt className="spinner" /> Генерация...</> : 'Сгенерировать сюжет'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {result && (
        <div className={`result-wrapper ${animateIn ? 'visible' : ''}`}>
          <div className="plot-card glass-card">
            <h3><FaFeatherAlt /> Завязка</h3>
            <p>{result.plot}</p>
          </div>
          <div className="palette-card glass-card">
            <h3><FaPalette /> Палитра</h3>
            <div className="palette">
              {result.palette.map((color, idx) => (
                <div
                  key={idx}
                  className="color-swatch"
                  style={{ backgroundColor: color, animationDelay: `${idx * 0.1}s` }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryGenerator;