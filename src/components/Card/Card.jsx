import './card.css'

const Card = ({img, number, title, text}) =>{
    return(
        <div className="card">
            <img src={img}/>
            <div>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
            </div>
        </div>
    )
}

export {Card}