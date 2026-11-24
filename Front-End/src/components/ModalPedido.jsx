import { useState } from 'react';
import './ModalPedido.css';

const PRODUTOS = {
  porcoes: [
    { id: 1, nome: 'Taxa de pesca', descricao: 'Por pessoa, vara e isca', preco: 25 },
    { id: 2, nome: 'Tilápia frita', descricao: 'Serve 3 pessoas', preco: 68 },
  ],
  lanches: [
    { id: 3, nome: 'X-Tudo Especial', descricao: 'Pão, carne, bacon, ovo, queijo e salada', preco: 28 },
  ],
  bebidas: [
    { id: 4, nome: 'Refrigerante Lata', descricao: 'Coca-Cola, Guaraná ou Sprite', preco: 6 },
  ],
  sobremesas: [
    { id: 5, nome: 'Pudim de Leite', descricao: 'Fatia generosa', preco: 10 },
  ],
};

const ABAS = [
  { chave: 'porcoes', rotulo: 'Porções' },
  { chave: 'lanches', rotulo: 'Lanches' },
  { chave: 'bebidas', rotulo: 'Bebidas' },
  { chave: 'sobremesas', rotulo: 'Sobremesas' },
];

const moeda = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function ModalPedido({ numeroMesa, onClose }) {
  const [abaAtiva, setAbaAtiva] = useState('porcoes');
  const [itens, setItens] = useState([]); // produtos adicionados ao pedido

  // Adiciona o produto, ou soma +1 se ele já estiver no pedido
  const adicionar = (produto) => {
    setItens((atual) => {
      const existe = atual.find((i) => i.id === produto.id);
      if (existe) {
        return atual.map((i) =>
          i.id === produto.id ? { ...i, qtd: i.qtd + 1 } : i
        );
      }
      return [...atual, { ...produto, qtd: 1 }];
    });
  };

  // delta = +1 ou -1. Se chegar a 0, o item sai do pedido
  const alterarQtd = (id, delta) => {
    setItens((atual) =>
      atual
        .map((i) => (i.id === id ? { ...i, qtd: i.qtd + delta } : i))
        .filter((i) => i.qtd > 0)
    );
  };

  const remover = (id) => {
    setItens((atual) => atual.filter((i) => i.id !== id));
  };

  const total = itens.reduce((soma, i) => soma + i.preco * i.qtd, 0);

  return (
    <div className="overlay-modal">
      <div className="modal-pedido">
        <div className="header-pedido">
          <div className="numero">
            <h3>Mesa {numeroMesa}</h3>
            <h4>Pedido: #0023</h4>
          </div>
          <div className="acoes-direita">
            <input
              type="text"
              placeholder="Digite o nome do cliente"
              className="input-cliente"
            />
            <button className="btn-close" onClick={onClose}>X</button>
          </div>
        </div>

        <div className="body-pedido">
          {/* ESQUERDA: categorias + produtos */}
          <div className="itens-pedido">
            <nav className="menu-categorias">
              <ul>
                {ABAS.map((aba) => (
                  <li key={aba.chave}>
                    <button
                      className={abaAtiva === aba.chave ? 'active' : ''}
                      onClick={() => setAbaAtiva(aba.chave)}
                    >
                      {aba.rotulo}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="conteudo-categoria">
              <div className="lista-itens">
                {PRODUTOS[abaAtiva].map((produto) => (
                  <button
                    key={produto.id}
                    className="card-item"
                    onClick={() => adicionar(produto)}
                  >
                    <h4>{produto.nome}</h4>
                    <p>{produto.descricao}</p>
                    <span>{moeda(produto.preco)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* DIREITA: itens adicionados */}
          <aside className="resumo-pedido">
            <h4 className="titulo-resumo">Itens do pedido</h4>

            <div className="lista-resumo">
              {itens.length === 0 && (
                <p className="vazio">Nenhum item adicionado</p>
              )}

              {itens.map((item) => (
                <div className="item-resumo" key={item.id}>
                  <div className="item-info">
                    <p className="item-nome">{item.nome}</p>
                    <span className="item-preco">
                      {moeda(item.preco * item.qtd)}
                    </span>
                  </div>

                  <div className="item-controles">
                    <button
                      className="btn-qtd"
                      onClick={() => alterarQtd(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="qtd">{item.qtd}</span>
                    <button
                      className="btn-qtd"
                      onClick={() => alterarQtd(item.id, +1)}
                    >
                      +
                    </button>
                    <button
                      className="btn-remover"
                      onClick={() => remover(item.id)}
                      title="Remover item"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="total">
              <h4>Total:</h4>
              <p>{moeda(total)}</p>
            </div>
            <div className="acoes-pedido">
  <button className="btn-cozinha">Salvar e enviar para cozinha</button>
  <button className="btn-finalizar">Finalizar mesa</button>
</div>
          </aside>
        </div>
      </div>
    </div>
  );
}