import CopyRight from "../Row/CopyRight";
import './Row.css'

function Row() {
    const cityName= {
        name: 'New York'
    }
    return (  
        <>
        <p>Bienvenido a la aplicaion</p>
        <p>Estamos en la ciudad de {cityName.name}</p>
        <img className="city" src="https://images.pexels.com/photos/33489255/pexels-photo-33489255.jpeg" alt="Ciudad"></img>
        <p>Simulando un renglon</p>
        </>
    );
}

export default Row;