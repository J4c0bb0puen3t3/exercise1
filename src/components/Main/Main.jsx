import Section from "./Section/Section";
import Row from "../Row/Row";
import Video from "../Video/Video";
import Button from "../Button/Button";

function Main() {
    return ( 
        <main>
            <p>Estamos dentro de un componente Main</p>
            <Section>
                <Row />
                <Button />
            </Section>
        </main>
     );
}

export default Main; 