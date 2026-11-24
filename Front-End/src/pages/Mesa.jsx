import './Mesa.css';
import { useState } from 'react';
import { CardMesa } from '../components/CardMesa';
import { FaClipboardList, FaPlus } from 'react-icons/fa';
import ModalPedido from '../components/ModalPedido';

export default function Mesa() {
  const [mesaSelecionada, setMesaSelecionada] = useState(null); // Estado para controlar a mesa selecionada

  // PASSO 1: O array começa vazio (0 mesas) ao abrir a página/caixa
  const [mesas, setMesas] = useState([]);

  // Estado para controlar a mensagem de aviso na tela
  const [mensagem, setMensagem] = useState('');

  // PASSO 2: A função que roda quando clica no botão "Nova Mesa"
  const handleNovaMesa = () => {
    // Verificamos se o array está vazio (menor ou igual a zero)
    if (mesas.length <= 0) {
      const novaMesa = {
        id: Date.now(),
        numero: 1, // Se for a primeira, começa obrigatoriamente no número 1
        status: 'livre',
      };
      setMesas([novaMesa]); // Cria o array colocando a primeira mesa
      setMensagem('Primeira mesa criada com sucesso!');
    } else {
      // Se já houver mesas, pegamos o número da última e somamos + 1
      const proximoNumeroMesa = mesas[mesas.length - 1].numero + 1;

      const novaMesa = {
        id: Date.now(),
        numero: proximoNumeroMesa,
        status: 'livre',
      };

      setMesas([...mesas, novaMesa]); // Copia as antigas e adiciona a nova no final
      setMensagem(`Mesa ${proximoNumeroMesa} adicionada!`);
    }

    // Faz a mensagem flutuante sumir depois de 3 segundos
    setTimeout(() => {
      setMensagem('');
    }, 3000);
  };

  return (
    <div className="mesa">
      {/* Alerta flutuante de feedback */}
      {mensagem && (
        <div className="alerta-sucesso">
          {mensagem}
        </div>
      )}

      {/* Cabeçalho com os botões */}
      <div className="mesa-header">
        <h2>Mesas</h2>
        <button className="btn-nova-mesa" onClick={handleNovaMesa}>
          Nova Mesa <FaPlus size={15} />
        </button>
        <button className="btn-pedido" onClick={() => {
          // Lógica para abrir o modal de pedidos geral, se necessário
        }}>
          <FaClipboardList size={15} />
          <span> Ver Pedidos</span>
        </button>
      </div>

      {/* PASSO 3: A Área onde as mesas (ou a mensagem de vazio) aparecem */}
      <div className="mesa-container">
        {mesas.length === 0 ? (
          <div className="sem-mesas">
            <p>Nenhuma mesa cadastrada ainda.</p>
            <span>Clique em <strong>"Nova Mesa"</strong> para criar a primeira mesa e começar o caixa!</span>
          </div>
        ) : (
          mesas.map((mesa) => (
            <CardMesa 
              key={mesa.id} 
              numero={mesa.numero} 
              status={mesa.status} 
              onClick={() => {setMesaSelecionada(mesa.numero); }} 
            />
          ))
        )}
      </div>

      {/* O Modal aparece flutuando por cima da tela apenas se uma mesa foi selecionada */}
      {mesaSelecionada && (
        <ModalPedido 
          numeroMesa={mesaSelecionada} 
          onClose={() => setMesaSelecionada(null)} 
        />
      )}
    </div>
  );
}