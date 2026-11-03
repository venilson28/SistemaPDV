// src/App.jsx
import { Routes, Route } from 'react-router-dom';

import Mesa from './pages/Mesa';
import Header from './components/Header';

import './App.css';

export default function App() {
  return (
 <>
  
      <Header />
      <main className="conteudo">
        <Routes>
         <Route path="/mesas" element={<Mesa />} />   {/* liga ao menu */}
        </Routes>
      </main>
  </>
  );
}