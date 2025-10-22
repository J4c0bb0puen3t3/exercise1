import { useContext } from "react";
import { AppContext } from "../AppContext/AppContext.jsx";

function Button() {
    const { CopyRight, setCopyRight } = useContext(AppContext);
    return ( 
        <div>
            <h1>{CopyRight}</h1>
            <button onClick={() => setCopyRight('2025 © All rights reserved')}>
                Click Me
            </button>
        </div>
     );
}


export default Button;