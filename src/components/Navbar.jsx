import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export function Brand() {
    return (
        <Link className="brand" to="/" aria-label="Nexora home">
            <span className="brand-mark" aria-hidden="true"><span></span><span></span></span>
            nexora<span className="brand-dot">.</span>
        </Link>
    );
}

export default function Navbar({ onContact }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    function openContact() {
        setMenuOpen(false);
        onContact();
    }

    return (
        <header className="site-header">
            <nav className="nav-container container" aria-label="Main navigation">
                <Brand />
                <button 
                    className="menu-toggle"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="main-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span><span></span>
                </button>
                <div className={menuOpen ? "nav-links open" : "nav-links"} id="main-menu">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/services">Services</NavLink>
                    <button className="button button-outline nav-cta" onClick={openContact}>
                        Let's talk
                    </button>
                </div>
            </nav>
        </header>
    );
}
