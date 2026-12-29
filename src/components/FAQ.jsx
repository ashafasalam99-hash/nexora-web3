import { useState } from "react";
import { faqs } from "../data/faqs";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    function toggleQuestion(index) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <section className="container section faq-section">
            <div>
                <p className="eyebrow">FAQ</p>
                <h2>Good questions.<br />Clear answers.</h2>
            </div>
            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <div className="faq-item" key={faq.question}>
                        <button
                            className="faq-question"
                            aria-expanded={openIndex === index}
                            aria-controls={"answer-" + index}
                            onClick={() => toggleQuestion(index)}
                        >
                            {faq.question}
                            <span aria-hidden="true">{openIndex === index ? "−" : "+"}</span>
                        </button>
                        {openIndex === index && (
                            <p id={"answer-" + index}>{faq.answer}</p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
