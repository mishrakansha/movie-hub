import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <Router>
      <div>
        <Header onSearch={setSearchTerm}  />
        <Routes>
          <Route path="/" element={<MovieList searchTerm={searchTerm} />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
