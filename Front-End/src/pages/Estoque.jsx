import { FaPlus, FaSearch } from 'react-icons/fa';
import './Estoque.css';
import { useState } from 'react';
import AddProdutos from '../components/AddProdutos';


export default function Estoque() {

    const [modalAberto, setModalAberto] = useState(false);

    return (
        <section className="pagina-estoque">
            <div className="topo-estoque">
                <h2>Estoque</h2>

                <div className="acoes-estoque">
                    <div className="campo-busca">
                        <FaSearch size={14} />
                        <input type="text" placeholder="Buscar produto..." />
                    </div>

                    <button className="btn-adicionar" onClick={() => setModalAberto(true)}>
                        Adicionar produto <FaPlus size={12} />
                    </button>
                    {modalAberto && <AddProdutos onClose={() => setModalAberto(false)} />}
                </div>
            </div>

            <div className="tabela-estoque">
                <div className="linha-estoque cabecalho">
                    <span>Produto</span>
                    <span>Categoria</span>
                    <span>Preço</span>
                    <span>Quantidade</span>
                    <span>Ações</span>
                </div>

                <div className="linha-estoque">
                    <span className="produto-nome">Refrigerante Lata</span>
                    <span>Bebidas</span>
                    <span>R$ 6,00</span>
                    <span>48 un</span>
                    <span className="acoes-linha">
                        <button className="btn-acao">Editar</button>
                        <button className="btn-acao perigo">Excluir</button>
                    </span>
                </div>

                <div className="linha-estoque">
                    <span className="produto-nome">Pudim de Leite</span>
                    <span>Sobremesas</span>
                    <span>R$ 10,00</span>
                    <span>12 un</span>
                    <span className="acoes-linha">
                        <button className="btn-acao">Editar</button>
                        <button className="btn-acao perigo">Excluir</button>
                    </span>
                </div>
            </div>
        </section>
    );
}