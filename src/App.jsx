import React, { useEffect } from 'react'
import Header from './components/Header/Header.jsx'
import Main from './components/Main/Main.jsx'
import Footer from './components/Footer/Footer.jsx'
import { AppContext } from './components/AppContext/AppContext.jsx'
import './App.css'
import api from './dataProvider/api.js'


function App() {
const [cards, setCards] = React.useState([])

useEffect(() => {
  (async () => {
      await api
        .getAllCards()
        .then((data) => {
          setCards(data);
        })
        .catch((error) => {
          console.error("Error getting Cards: " + error);
        });
    })();
}, [])

async function handDeleteCard(card) {
  await api
  .deleteCard(card._id)
  .then(() => {
    const newArray = cards.filter(
      (currentCard) => currentCard._id !== card._id
    );
    setCards(newArray);
  })
  .catch((error) => console.error(error));
}

async function handleUpdateCard(card) {
  const likeinvertido = !card.like;
  await api
   .updateCard(card._id, likeinvertido)
    .then(() => {
      // card.like = !card.like
      const temp = { ...card, like: likeinvertido };
      console.log(temp);

      // const cartemporal = [{}, {}];
      setCards((prev) => {
        return prev.map((element) =>
          element._id === temp._id ? temp : element
        );
      });
    })

  .catch((error) => console.error(error));
}

  return (
    <AppContext.Provider value={{ cards, setCards }} >
    
    <div className='app'>
      <div className='app_content'>
        <Header  />
        <Main cards={cards} handleDeleteCard={handDeleteCard} handleUpdateCard={handleUpdateCard}/>
        <Footer />
      </div>
    </div>
    </AppContext.Provider>
  )
}

export default App
