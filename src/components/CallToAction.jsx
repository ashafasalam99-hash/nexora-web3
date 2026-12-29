export default function CallToAction({ onContact }) {
    return (
        <section className="container section">
            <div className="cta-panel">
                <div>
                    <p className="eyebrow">Ready when you are</p>
                    <h2>Let's build something<br className="desktop-only" /> beyond ordinary.</h2>
                    <p>Bring your idea. We'll help you find the right way forward.</p>
                </div>
                <button className="button button-primary" onClick={() => onContact()}>
                    Start a project
                </button>
            </div>
        </section>
    );
}
