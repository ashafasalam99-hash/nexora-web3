import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import CallToAction from "../components/CallToAction";
import { services } from "../data/services";
import heroArt from "../assets/hero-art.png";
import "./Home.css";

export default function Home({ onContact }) {
    return (
        <>
            <section className="hero container">
                <div className="hero-copy">
                    <p className="eyebrow">Web3 development studio</p>
                    <h1>Build what<br />comes <span className="gradient-text">next.</span></h1>
                    <p className="hero-description">From smart contracts to decentralized applications, we turn complex ideas into digital experiences built for the next era of the internet.</p>
                    <div className="hero-actions">
                        <Link className="button button-primary" to="/services">Explore services</Link>
                        <button className="button button-outline" onClick={() => onContact()}>Start a project</button>
                    </div>
                    <div className="hero-note">Built for an open, decentralized future.</div>
                </div>
                <div className="hero-art">
                    <img src={heroArt} alt="Futuristic interlocking titanium rings with violet and cyan crystalline edges" />
                </div>
            </section>

            <section className="tech-strip" aria-label="Technologies">
                <div className="container tech-inner">
                    <p>Built for the Web3 ecosystem</p>
                    <div className="tech-items">
                        <span><b>◆</b> Ethereum</span>
                        <span><b>≋</b> Solana</span>
                        <span><b>⬡</b> Polygon</span>
                        <span><b>⌘</b> Solidity</span>
                    </div>
                </div>
            </section>

            <section className="container section">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">What we do</p>
                        <h2>Tomorrow's technology.<br />Built today.</h2>
                    </div>
                    <Link className="text-link" to="/services">View all services</Link>
                </div>
                <div className="service-grid">
                    {services.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} />)}
                </div>
            </section>

            <section className="container section value-section">
                <div className="value-visual" aria-hidden="true">
                    <div className="value-grid"></div>
                    <div className="chain-block block-top"><span>◆</span></div>
                    <div className="chain-block block-middle"><span>⬡</span></div>
                    <div className="chain-block block-bottom"><span>✧</span></div>
                    <div className="chain-line"></div>
                </div>
                <div className="value-copy">
                    <p className="eyebrow">Our approach</p>
                    <h2>Complex technology.<br />Human experiences.</h2>
                    <p>Web3 shouldn't feel out of reach. Our approach puts usability, careful engineering and trust at the center of the experience.</p>
                    <ul className="value-list">
                        <li><span>✓</span><div><strong>Security-minded development</strong><p>Think about risks from the very first design decision.</p></div></li>
                        <li><span>✓</span><div><strong>People-first interfaces</strong><p>Technology that feels natural to use, no matter your experience.</p></div></li>
                        <li><span>✓</span><div><strong>Purposeful innovation</strong><p>Use blockchain where it creates real, meaningful value.</p></div></li>
                    </ul>
                </div>
            </section>
            <CallToAction onContact={onContact} />
        </>
    );
}
