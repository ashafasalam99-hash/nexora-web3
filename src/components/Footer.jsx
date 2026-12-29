import { Link } from "react-router-dom";
import { Brand } from "./Navbar";

export default function Footer({ onContact }) {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-main">
                    <div>
                        <Brand />
                        <p>Making decentralized technology<br />work for the real world.</p>
                    </div>
                    <div className="footer-links">
                        <Link to="/">Home</Link>
                        <Link to="/services">Services</Link>
                        <button onClick={() => onContact()}>Contact</button>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} Nexora Studio</span>
                </div>
            </div>
        </footer>
    );
}
