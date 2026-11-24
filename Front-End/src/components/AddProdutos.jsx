import './AddProdutos.css';

const CATEGORIAS = ['Porções', 'Lanches', 'Bebidas', 'Sobremesas'];

export default function AddProdutos({ onClose }) {
  return (
    <div className="overlay-produto">
      <div className="modal-produto">
        <div className="header-produto">
          <div>
            <h3>Novo produto</h3>
            <h4>Preencha os dados para adicionar ao estoque</h4>
          </div>
          <button className="btn-close-produto" onClick={onClose}>X</button>
        </div>

        <form className="form-produto" onSubmit={(e) => e.preventDefault()}>
          <div className="campo">
            <label>Categoria</label>
            <div className="categorias-produto">
              {CATEGORIAS.map((cat, i) => (
                <label key={cat}>
                  <input
                    type="radio"
                    name="categoria"
                    value={cat}
                    defaultChecked={i === 0}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="campo">
            <label htmlFor="nome">Nome do produto</label>
            <input id="nome" type="text" placeholder="Ex: Tilápia frita" />
          </div>

          <div className="campo">
            <label htmlFor="descricao">Descrição</label>
            <input id="descricao" type="text" placeholder="Ex: Serve 3 pessoas" />
          </div>

          <div className="linha-campos">
            <div className="campo">
              <label htmlFor="preco">Preço (R$)</label>
              <input id="preco" type="number" step="0.01" min="0" placeholder="0,00" />
            </div>

            <div className="campo">
              <label htmlFor="quantidade">Quantidade</label>
              <input id="quantidade" type="number" min="0" placeholder="0" />
            </div>

            <div className="campo">
              <label htmlFor="unidade">Unidade</label>
              <select id="unidade" defaultValue="un">
                <option value="un">Unidade (un)</option>
                <option value="kg">Quilo (kg)</option>
                <option value="l">Litro (l)</option>
                <option value="pct">Pacote (pct)</option>
              </select>
            </div>
          </div>

          <div className="acoes-produto">
            <button type="button" className="btn-cancelar" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-salvar">
              Salvar produto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}