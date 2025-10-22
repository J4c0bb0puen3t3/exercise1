import "./Footer.css";
import CopyRight from "../Row/CopyRight";

function Footer({companyName, setCompanyName}) {
    return ( 
        <footer className="footer">
            <h1 className="footer_title">{companyName}</h1>
            <button onClick={() => setCompanyName('META Networks')}>
                Change Company Name
            </button>
            <p><CopyRight /></p>
        </footer>
     );
};
export default Footer;