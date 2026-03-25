import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import StoryGenerator from './pages/StoryGenerator';
import BookLibrary from './pages/BookLibrary';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="logo">
              <span className="logo-icon">📖✨</span>
              StoryForge
            </Link>
            <div className="nav-links">
              <Link to="/generator" className="nav-link">Генератор сюжетов</Link>
              <Link to="/library" className="nav-link">Библиотека книг</Link>
            </div>
          </div>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/generator" element={<StoryGenerator />} />
            <Route path="/library" element={<BookLibrary />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>StoryForge — создано с теплом для писателей, сценаристов и мечтателей</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;