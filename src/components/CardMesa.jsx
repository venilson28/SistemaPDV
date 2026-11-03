import './CardMesa.css';

// 1. Adicione o 'onClick' aqui nos parâmetros
export function CardMesa({ numero, status, onClick }) {

    return (
        /* 2. Coloque o onClick={onClick} aqui na div principal */
        <div className="card-mesa" onClick={onClick}>
            <div className="card-mesa-header">
                <h3>Mesa {numero}</h3>
                <span>{status}</span>
            </div>
            <div className="card-mesa-body">
                <p>R$ 50,00</p>
            </div>
        </div>
    );
}
export default CardMesa;