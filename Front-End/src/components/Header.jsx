import './Header.css';
import { NavLink } from 'react-router-dom';
import { CalendarClock, ClipboardList, Package, Receipt, ShoppingCart, Truck } from 'lucide-react';

const ITENS = [
  { to: '/caixa', rotulo: 'Caixa', Icone: Receipt },
  { to: '/mesas', rotulo: 'Mesas', Icone: CalendarClock },
  { to: '/delivery', rotulo: 'Delivery', Icone: Truck },
  { to: '/estoque', rotulo: 'Estoque', Icone: Package },
  { to: '/relatorio', rotulo: 'Relatórios', Icone: ClipboardList },
];

export function Header() {
  return (
    <aside className="header">
      <div className="menu-marca">
        <ShoppingCart size={18} />
        <div>
          <p className="menu-titulo">PDV Redes</p>
          <p className="menu-subtitulo">Sistema de atendimento</p>
        </div>
      </div>

      <nav className="menu-nav">
        {ITENS.map(({ to, rotulo, Icone }) => (
          <NavLink key={to} to={to} className="menu-link">
            <Icone size={16} />
            {rotulo}
          </NavLink>
        ))}
      </nav>

      <div className="menu-rodape">
        <p>Versção 1.0.0</p>
        <p>Liicença cormecial</p>
      </div>
    </aside>
  );
}

export default Header;