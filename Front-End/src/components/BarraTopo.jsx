import { useEffect, useState } from 'react';
import { Bell, CircleUserRound, Lock, LockOpen } from 'lucide-react';
import './BarraTopo.css';

export default function BarraTopo({ caixaAberto = false }) {
  const [agora, setAgora] = useState(new Date());

  // Atualiza o relógio
  useEffect(() => {
    const timer = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dia = agora.toLocaleDateString('pt-BR', { weekday: 'short' });
  const data = agora.toLocaleDateString('pt-BR');
  const hora = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const IconeCaixa = caixaAberto ? LockOpen : Lock;

  return (
    <header className="barra-topo">
      <div className="barra-usuario">
        <CircleUserRound size={16} />
        <strong>Venilson Pereira</strong>
      </div>

      <span className="barra-data">{dia}, {data} {hora}</span>

      <div className="barra-direita">
        <Bell size={16} aria-label="Notificações" />
        <span className={`barra-status ${caixaAberto ? 'aberto' : ''}`}>
          {caixaAberto ? 'Caixa aberto' : 'Caixa fechado'}
        </span>
        <IconeCaixa size={16} className="barra-cadeado" />
      </div>
    </header>
  );
}