import { useState } from "react";
import { Link } from "react-router-dom";
import { services } from "../data/services";
import { filterServices } from "../utils/filterServices";
import ServiceCard from "../components/ServiceCard";
import CallToAction from "../components/CallToAction";
import FAQ from "../components/FAQ";
import "./Services.css";

const categories = ["All", "Engineering", "Security", "Strategy"];
const steps = [
    { number: "01", title: "Discover", description: "Understand your users, goals and the problem worth solving." },
    { number: "02", title: "Design", description: "Plan the experience, architecture and security approach." },
    { number: "03", title: "Build", description: "Develop, test and refine the product in manageable stages." },
    { number: "04", title: "Launch", description: "Prepare for release and establish a plan for continued improvement." }
];

export default function Services({ onContact }) {
    const [category, setCategory] = useState("All");
    const visibleServices = filterServices(services, category);

    return (
        <>
            <section className="services-hero">
                <div className="container services-intro">
                    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Services</span></div>
                    <p className="eyebrow">Our services</p>
                    <h1>From idea to<br /><span className="gradient-text">on-chain reality.</span></h1>
                    <p>End-to-end Web3 capabilities for founders, innovators and teams building what's next.</p>
                    <button className="button button-primary" onClick={() => onContact()}>Discuss your idea</button>
                </div>
                <div className="services-decoration" aria-hidden="true">
                    <div className="service-orbit service-orbit-one"></div>
                    <div className="service-orbit service-orbit-two"></div>
                    <div className="service-orbit service-orbit-three"></div>
                    <span>⬡</span>
                </div>
            </section>
            <section className="container section services-catalogue">
                <div className="section-heading">
                    <div><p className="eyebrow">Explore our capabilities</p><h2>Find the right solution.</h2></div>
                    <span className="result-count" aria-live="polite">{visibleServices.length} services</span>
                </div>
                <div className="filters" aria-label="Filter services">
                    {categories.map((item) => (
                        <button 
                            key={item}
                            className={category === item ? "filter-button selected" : "filter-button"}
                            aria-pressed={category === item}
                            onClick={() => setCategory(item)}
                        >
                            {item === "All" ? "All services" : item}
                        </button>
                    ))}
                </div>
                <div className="service-grid detailed-grid">
                    {visibleServices.map((service) => (
                        <ServiceCard key={service.id} service={service} detailed onContact={onContact} />
                    ))}
                </div>
            </section>
            <section className="process-section">
                <div className="container section">
                    <div className="section-heading"><div><p className="eyebrow">How we work</p><h2>Clarity at every step.</h2></div></div>
                    <div className="process-grid">
                        {steps.map((step) => (
                            <article className="process-step" key={step.number}>
                                <span className="step-number">{step.number}</span>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <FAQ />
            <CallToAction onContact={onContact} />
        </>
    );
}
