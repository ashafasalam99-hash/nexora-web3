import { useEffect, useRef, useState } from "react";
import { services } from "../data/services";

export default function ContactModal({ service, onClose }) {
    const dialogRef = useRef(null);
    const [submitted, setSubmitted] = useState(false);
    const [name, setName] = useState("");

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    function handleSubmit(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setName(form.get("name"));
        setSubmitted(true);
    }

    return (
        <dialog
            className="contact-modal"
            ref={dialogRef}
            aria-labelledby="contact-title"
            onCancel={onClose}
            onClick={(event) => {
                if (event.target === dialogRef.current) {
                    const rect = dialogRef.current.getBoundingClientRect();
                    if (event.clientX < rect.left || event.clientX > rect.right ||
                        event.clientY < rect.top || event.clientY > rect.bottom) onClose();
                }
            }}
        >
            <button className="close-button" onClick={onClose} aria-label="Close contact form">×</button>
            {submitted ? (
                <div className="form-success" role="status">
                    <span className="service-icon" aria-hidden="true">✓</span>
                    <h2 id="contact-title">Thanks, {name}!</h2>
                    <p>Your demo request was completed. No information was sent to a server.</p>
                    <button className="button button-primary" onClick={onClose}>Done</button>
                </div>
            ) : (
                <>
                    <p className="eyebrow">Start a project</p>
                    <h2 id="contact-title">Tell us your idea.</h2>
                    <p className="modal-description">This is a demo form for our student project.</p>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <label htmlFor="name">Your name</label>
                        <input id="name" name="name" placeholder="Full name" required autoFocus />
                        <label htmlFor="email">Email address</label>
                        <input id="email" name="email" type="email" placeholder="you@example.com" required />
                        <label htmlFor="service">Service</label>
                        <select id="service" name="service" defaultValue={service || ""}>
                            <option value="">Select a service</option>
                            {services.map((item) => <option key={item.id}>{item.title}</option>)}
                            <option>Not sure yet</option>
                        </select>
                        <label htmlFor="message">Project idea</label>
                        <textarea id="message" name="message" rows="3" placeholder="What would you like to build?" required />
                        <button className="button button-primary" type="submit">Submit demo request</button>
                    </form>
                </>
            )}
        </dialog>
    );
}
