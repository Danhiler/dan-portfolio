import React from "react";
import Reveal from "./Reveal";

export default function ContactSection() {
    return (
        <section id="contact" className="section contact">
            <div className="container">
                <Reveal>
                    <div className="contact-grid">
                        <div>
                            <h2>Contact</h2>
                            <p className="subtitle">Happy to connect on AI engineering, product architecture, and full-stack web systems.</p>
                            <p>
                                Email: <a href="mailto:danhiler@gmail.com">danhiler@gmail.com</a>
                            </p>
                            <p style={{lineHeight: '1.5rem'}}>
                                GitHub: <a href="https://github.com/danhiler" target="_blank" rel="noreferrer">https://github.com/danhiler</a><br/>
                                LinkedIn: <a href="https://www.linkedin.com/in/danhiler" target="_blank" rel="noreferrer">https://linkedin.com/in/danhiler</a><br />
                                WhatsApp: <a href="https://wa.me/524426798891" target="_blank" rel="noreferrer">+52 4426798891</a>
                            </p>
                        </div>
                        <div className="contact-card">
                            <p>Want to connect or discuss a technical problem? Send a note and I’ll respond promptly.</p>
                            <a className="cta" href="https://wa.me/524426798891" target="_blank" rel="noreferrer">Message me</a>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}