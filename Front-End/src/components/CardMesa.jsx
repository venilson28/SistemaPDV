import './CardMesa.css';

// 1. Adicione o 'onClick' aqui nos parâmetros
export function CardMesa({ numero, status, onClick }) {

    return (
        /* 2. Coloque o onClick={onClick} aqui na div principal */
        <div className="card-mesa" onClick={onClick}>
            <div className="card-mesa-header">
                <h3>Mesa {numero}</h3>
                <span className="status">{status}</span>
            </div>
            <div className="card-mesa-body">
       
            </div>
        </div>
    );
}
export default CardMesa;