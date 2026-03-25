import React, { useState } from 'react';
import axios from 'axios';
import { FaSearch, FaBook, FaUser, FaExternalLinkAlt } from 'react-icons/fa';

const BookLibrary = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8000/api/books/search/', {
        params: { q: query }
      });
      setBooks(response.data.results || []);
    } catch (err) {
      setError('Не удалось найти книги. Попробуйте другой запрос.');
    } finally {
      setLoading(false);
    }
  };

  const getReadLink = (book) => {
  return `https://openlibrary.org/works/${book.id}?locale=ru`;
};

  return (
    <div className="library-page">
      <div className="library-header">
        <h2><FaBook /> Найди книгу по душе</h2>
      </div>

      <form onSubmit={searchBooks} className="search-form">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Поиск по названию, автору..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? 'Поиск...' : 'Найти'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card glass-card">
            {book.cover_image ? (
              <img src={book.cover_image} alt={book.title} className="book-cover" />
            ) : (
              <div className="book-cover-placeholder">
                <FaBook />
              </div>
            )}
            <div className="book-info">
              <h3 className="book-title">{book.title}</h3>
              <p className="book-author">
                <FaUser className="inline-icon" /> 
                {book.authors?.map(a => a.name).join(', ') || 'Неизвестен'}
              </p>
              <a 
                href={getReadLink(book)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="read-link"
              >
                Читать бесплатно <FaExternalLinkAlt />
              </a>
            </div>
          </div>
        ))}
      </div>

      {books.length === 0 && !loading && query && (
        <div className="no-books">
          <p>Ничего не найдено. Попробуйте другой запрос.</p>
        </div>
      )}
    </div>
  );
};

export default BookLibrary;