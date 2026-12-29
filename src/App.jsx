import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import Home from "./pages/Home";
import Services from "./pages/Services";

export default function App() {
    const [contact, setContact] = useState(null);
    const { pathname, hash } = useLocation();

    useEffect(() => {
        document.title = pathname === "/services"
            ? "Our services — Nexora"
            : "Nexora — Build what comes next";

        if (hash) {
            const target = document.getElementById(hash.slice(1));
            if (target) target.scrollIntoView({ block: "start" });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    function openContact(service = "") {
        setContact({ service });
    }

    return (
        <>
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Navbar onContact={openContact} />
            <main id="main-content">
                <Routes>
                    <Route path="/" element={<Home onContact={openContact} />} />
                    <Route path="/services" element={<Services onContact={openContact} />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <Footer onContact={openContact} />
            {contact && <ContactModal service={contact.service} onClose={() => setContact(null)} />}
        </>
    );
}
