import { useState } from 'react';
import './ModalPedido.css';

export default function ModalPedido({ numeroMesa, onClose }) {
    // Controla qual aba está ativa ('porcoes', 'bebidas', 'sobremesas', etc.)
    const [abaAtiva, setAbaAtiva] = useState('porcoes');

    return (
        /* 1. ADICIONADO O OVERLAY PARA O FUNDO FICAR ESCURO E O MODAL FLUTUAR */
        <div className="overlay-modal">
            <div className="modal-pedido">
                <div className="header-pedido">
                    <div className="numero">
                        {/* 2. AGORA MOSTRA O NÚMERO DA MESA CORRETO DINAMICAMENTE */}
                        <h3>Mesa {numeroMesa}</h3>
                        <h4>Pedido: #0023</h4>
                    </div>
                    <div className="acoes-direita">
                        <input type="text" placeholder="Digite o nome do cliente" className="input-cliente" />
                        {/* 3. ADICIONADO O onClick={onClose} PARA O BOTÃO FECHAR FUNCIONAR */}
                        <button className="btn-close" onClick={onClose}>X</button>
                    </div>
                </div>

                <div className="body-pedido">
                    <div className="itens-pedido">
                        {/* Menu de Categorias */}
                        <nav className="menu-categorias">
                            <ul>
                                <li>
                                    <button 
                                        className={abaAtiva === 'porcoes' ? 'active' : ''}
                                        onClick={() => setAbaAtiva('porcoes')}
                                    >
                                        Porções
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        className={abaAtiva === 'lanches' ? 'active' : ''}
                                        onClick={() => setAbaAtiva('lanches')}
                                    >
                                        Lanches
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        className={abaAtiva === 'bebidas' ? 'active' : ''}
                                        onClick={() => setAbaAtiva('bebidas')}
                                    >
                                        Bebidas
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        className={abaAtiva === 'sobremesas' ? 'active' : ''}
                                        onClick={() => setAbaAtiva('sobremesas')}
                                    >
                                        Sobremesas
                                    </button>
                                </li>
                            </ul>
                        </nav>

                        {/* CONTEÚDO QUE MUDA CONFORME A ABA CLICADA */}
                        <div className="conteudo-categoria">
                            {abaAtiva === 'porcoes' && (
                                <div className="lista-itens">
                                    <div className="card-item">
                                        <h4>Taxa de pesca</h4>
                                        <p>Por pessoa, vara e isca</p>
                                        <span>R$ 25,00</span>
                                    </div>
                                    <div className="card-item">
                                        <h4>Tilápia frita</h4>
                                        <p>Serve 3 pessoas</p>
                                        <span>R$ 68,00</span>
                                    </div>
                                </div>
                            )}

                            {abaAtiva === 'lanches' && (
                                <div className="lista-itens">
                                    <div className="card-item">
                                        <h4>X-Tudo Especial</h4>
                                        <p>Pão, carne, bacon, ovo, queijo e salada</p>
                                        <span>R$ 28,00</span>
                                    </div>
                                </div>
                            )}

                            {abaAtiva === 'bebidas' && (
                                <div className="lista-itens">
                                    <div className="card-item">
                                        <h4>Refrigerante Lata</h4>
                                        <p>Coca-Cola, Guaraná ou Sprite</p>
                                        <span>R$ 6,00</span>
                                    </div>
                                </div>
                            )}

                            {abaAtiva === 'sobremesas' && (
                                <div className="lista-itens">
                                    <div className="card-item">
                                        <h4>Pudim de Leite</h4>
                                        <p>Fatia generosa</p>
                                        <span>R$ 10,00</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="resumo-pedido">
                        <div className="total">
                            <h4>Total:</h4>
                            <p>R$ 25,00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
