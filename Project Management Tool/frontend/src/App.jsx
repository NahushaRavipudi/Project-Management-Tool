import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import KanbanBoard from './components/KanbanBoard';

function App() {
  return (
    <BrowserRouter>
      <header style={{ padding: 12, borderBottom: '1px solid #eee' }}>
        <Link to="/" style={{ fontWeight: 'bold' }}>Project Management</Link>
      </header>
      <main style={{ padding: 12 }}>
        <Routes>
          <Route path="/" element={<KanbanBoard />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
