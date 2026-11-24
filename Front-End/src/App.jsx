// src/App.jsx
import { Routes, Route } from 'react-router-dom';

import Mesa from './pages/Mesa';
import Header from './components/Header';
import Estoque from './pages/Estoque';

import './App.css';

export default function App() {
  return (
 <>
  
      <Header />
      <main className="conteudo">
        <Routes>
         <Route path="/mesas" element={<Mesa />} />   {/* liga ao menu */}
         <Route path="/estoque" element={<Estoque />} />   {/* liga ao menu */}
        </Routes>
      </main>
  </>
  );
}