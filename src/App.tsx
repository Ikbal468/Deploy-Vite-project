import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import SearchPage from './features/search/SearchPage';
import AnimeDetailPage from './features/anime/AnimeDetailPage';

export default function App() {
  return (
    <div>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
        <Link to="/">Home</Link>
      </nav>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/anime/:id" element={<AnimeDetailPage />} />
      </Routes>
    </div>
  );
}
