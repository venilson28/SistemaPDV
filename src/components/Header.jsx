import './Header.css';
import { FaRegBell } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

export function Header() {
    return (
        <header className="header">
            <div className="boas-vindas">
                <h2 >Bem-vindo, Venilson</h2>
                <p>Pesque Pague lima</p>
            </div>
            <nav className="navegacao">
                <ul>
                      <li><NavLink to="/caixa">Caixa</NavLink></li>
               <li><NavLink to="/mesas">Mesas</NavLink></li>
              
                <li><NavLink to="/delivery">Delivery</NavLink></li>
                <li><NavLink to="/ajustes">Ajustes</NavLink></li>
                {/* Corrigi o caminho do Relatório para /relatorio (estava /ajustes igual ao de cima) */}
                <li><NavLink to="/relatorio">Relatório</NavLink></li>
    
                </ul>
            </nav>
            <div className="tempo">
                <FaRegBell size={16} />
            </div>
            <div className="adm">
                <div className="img">VP</div>
                <div className="nome-adm"><p>Venilson Pereira</p>
                    <p className='pm'>Administrador</p>
                </div>
            </div>
        </header>
    );
}
export default Header;