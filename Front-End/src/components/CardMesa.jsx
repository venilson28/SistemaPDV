import './CardMesa.css';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';

export function CardMesa({ numero, status = 'livre', onClick }) {
  // "Ocupada" vira "ocupada"; "Aguardando pagamento" vira "aguardando-pagamento"
  const classe = status.toLowerCase().trim().replace(/\s+/g, '-');

  return (
    <button type="button" className={`card-mesa ${classe}`} onClick={onClick}>
      <span className="card-mesa-header">
        <span className="card-mesa-icone">
          <UtensilsCrossed size={20} />
        </span>
        <span className="status">{status}</span>
      </span>

      <span className="card-mesa-body">
        <span className="card-mesa-rotulo">Mesa</span>
        <span className="card-mesa-numero">{numero}</span>
      </span>

      <span className="card-mesa-rodape">
        {classe === 'livre' ? 'Abrir pedido' : 'Ver mesa'}
        <ArrowRight size={16} />
      </span>
    </button>
  );
}

export default CardMesa;