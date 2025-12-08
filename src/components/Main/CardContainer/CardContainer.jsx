import "./CardContainer.css";
import Card from "../Card/Card";

const CardContainer = ({cards, handleDeleteCard, handleUpdateCard }) => {
    
    return (
        <div className="card-container">
            <ul className="card-container__list">
        {cards.map((card, index) => (
          <li key={card._id}>
            <Card card={card} 
            handleDeleteCard={handleDeleteCard} 
            handleUpdateCard={handleUpdateCard} />
          </li>
        ))}
      </ul>
        </div>
    );
};

export default CardContainer;