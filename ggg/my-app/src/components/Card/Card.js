import './Card.css';

function Card({ Фотка, Название, Описание }) {

    return (
        <div >
            <div className="card">
                <h1>{Название}</h1>
                <p>{Описание}</p>
                <button>Купить</button>
            </div>
        </div>
    )
}
export default Card;