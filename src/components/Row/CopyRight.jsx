import { useContext } from "react";
import { AppContext } from "../AppContext/AppContext.jsx";

function CopyRight() {
    const { CopyRight } = useContext(AppContext);
    return ( 
        <p>{CopyRight}</p>
     );
}

export default CopyRight;