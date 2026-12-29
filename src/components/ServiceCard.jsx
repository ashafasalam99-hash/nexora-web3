import { Link } from "react-router-dom";

export default function ServiceCard({ service, detailed = false, onContact }) {
    return (
        <article className="service-card" id={service.id}>
            <div className="card-top">
                <span className="service-icon" aria-hidden="true">{service.symbol}</span>
                {detailed && <span className="category-label">{service.category}</span>}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            {detailed ? (
                <>
                    <ul className="feature-list">
                        {service.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                    <button className="text-link" onClick={() => onContact(service.title)}>
                        Discuss this service
                    </button>
                </>
            ) : (
                <Link className="text-link" to={"/services#" + service.id}>
                    Explore service
                </Link>
            )}
        </article>
    );
}
