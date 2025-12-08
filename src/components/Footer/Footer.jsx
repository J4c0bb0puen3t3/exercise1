import "./Footer.css";
import CopyRight from "../Row/CopyRight";

function Footer() {
    return ( 
        <footer className="footer">
            <h1 className="footer_title">@CopyRight</h1>
            <div className="footer-content">
                <CopyRight />
            </div>
        </footer>
     );
};
export default Footer;