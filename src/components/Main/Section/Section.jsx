import "./Section.css";

function Section({children}) {
    return ( 
        <>
        <div className="children">{children}
            <p>Este parrafo tendra children</p>
            </div>    
        </>
    );
}

export default Section;