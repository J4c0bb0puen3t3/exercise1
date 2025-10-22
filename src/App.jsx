import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header.jsx'
import Main from './components/Main/Main.jsx'
import Footer from './components/Footer/Footer.jsx'
import { AppContext } from './components/AppContext/AppContext.jsx'


function App() {
const [companyName, setCompanyName] = useState('Bienvenido a Networks'); //compartir el estado
const [CopyRight, setCopyRight] = useState('2024 © All rights reserved'); //compartir el estado
  return (
    <AppContext.Provider value={{ CopyRight, setCopyRight }}>
    <>
      <Header companyName={companyName} />
      <Main />
      <Footer companyName={companyName} setCompanyName={setCompanyName}/>
    </>
    </AppContext.Provider>
  )
}

export default App
