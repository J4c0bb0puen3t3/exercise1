import "./Main.css";
import Profile from "./Profile/Profile.jsx";
import Cardcontainer from "../Main/CardContainer/CardContainer.jsx";

function Main({cards, handleDeleteCard, handleUpdateCard}) {
    
    return ( 
        <main className="main">
            <section className="traveler">
                <Profile />
            </section>
            <section className="gallery">
                <Cardcontainer cards={cards} 
                handleDeleteCard={handleDeleteCard} 
                handleUpdateCard={handleUpdateCard} />
            </section>            
        </main>
     );
}

export default Main; 