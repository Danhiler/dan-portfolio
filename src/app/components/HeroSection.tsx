import React from "react";
import Reveal from "./Reveal";

export default function HeroSection() {
    return (
        <section id="hero" className="section hero">
            <div className="container hero-grid">
                <Reveal>
                    <div className="hero-content">
                        <h1>Dan Hilerowicz</h1>
                        <p className="hero-role">Senior Full-Stack AI Engineer</p>
                        <p className="subtitle">8+ years building scalable, cloud-native web applications at Nordstrom, Wix, and NetApp — and shipping production AI products with MCP servers, Claude, Gemini, and modern TypeScript stacks.</p>
                        <div className="hero-ctas">
                            <a className="cta" href="#projects">See my work</a>
                            <a className="cta-secondary" href="#experience">Experience</a>
                        </div>
                        <div className="hero-meta">
                            <span>TypeScript · React · Next.js · Node.js · MCP · Claude &amp; Gemini APIs · Vercel AI SDK · GCP / AWS</span>
                        </div>
                    </div>
                </Reveal>

                <Reveal>
                    <div className="hero-photo">
                        <img src="/dan-image.jpeg" alt="Dan Hilerowicz" className="profile-img" />
                    </div>
                </Reveal>
            </div>
        </section>
    );
}