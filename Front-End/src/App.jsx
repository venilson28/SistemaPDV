// src/App.jsx
import { Routes, Route } from 'react-router-dom';

import Mesa from './pages/Mesa';
import Header from './components/Header';
import Estoque from './pages/Estoque';
import BarraTopo from './components/BarraTopo';

import './App.css';

export default function App() {
return (
  <div className="layout">
    <Header />

    <div className="principal">
      <BarraTopo />

      <main className="conteudo">
        <Routes>
          <Route path="/mesas" element={<Mesa />} />
          <Route path="/estoque" element={<Estoque />} />
        </Routes>
      </main>
    </div>
  </div>
);
}