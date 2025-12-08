import react from '../../App'; 
import { useState } from 'react';
import "./Header.css";


function Header() {
    
    return ( 
        <>
        <header className='header'>
            <img className='header_logo'
            src='src/images/logo-mexico.jpeg'
            alt='Megical Mexico Logo'
            ></img>
        <h1 className='header__title'>
            Mexico Magico
        </h1>
        </header> 
        </>
     );
}

export default Header;