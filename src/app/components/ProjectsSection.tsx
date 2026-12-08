import React from "react";
import Reveal from "./Reveal";

type Project = {
    title: string;
    category: string;
    description: string;
    tags: string[];
    image?: string;
    accent?: string;
    link?: string;
    linkLabel?: string;
};

const projects: Project[] = [
    {
        title: "Campaign Planner & MCP Server",
        category: "AI · MCP Server",
        description:
            "AI-powered email campaign platform exposing a custom Model Context Protocol (MCP) server so Claude Code generates brand kits, campaign strategies, and HTML emails directly into a Next.js review workflow synced with Klaviyo & Mailchimp.",
        tags: ["MCP", "Vercel AI SDK", "Vertex AI", "Next.js 16", "Drizzle / Turso"],
        accent: "linear-gradient(135deg, #1e3a8a 0%, #5b21b6 100%)",
    },
    {
        title: "GoUpward AI",
        category: "Multimodal AI · GCP",
        description:
            "Automated US SMB Shopify discovery, 6-pillar CRO audit, and outreach engine. Runs Playwright + PageSpeed audits with GCS screenshots and uses Vertex AI Gemini 2.5 Pro/Flash for multimodal grounded outreach via Cloud Run & Resend.",
        tags: ["Gemini 2.5", "Next.js", "Hono", "BigQuery", "Playwright", "Cloud Run"],
        accent: "linear-gradient(135deg, #0f766e 0%, #1d4ed8 100%)",
    },
    {
        title: "Snap Route Messages",
        category: "AI Bot · Meta WhatsApp",
        description:
            "Production WhatsApp Business AI bot, shared inbox, and CRM powered by the Anthropic Claude SDK and Meta WhatsApp Cloud API — automating WooCommerce order alerts, failed-payment recovery, and Gmail/Sheets sync.",
        tags: ["Claude SDK", "WhatsApp Cloud API", "Next.js", "Turso", "WooCommerce"],
        accent: "linear-gradient(135deg, #065f46 0%, #0e7490 100%)",
    },
    {
        title: "MySleepyHero",
        category: "AI SaaS · E-Commerce",
        description:
            "Multilingual AI personalized children's storybook SaaS using Google Gemini, Firebase/Firestore, GCS, Stripe, Lulu Print API, and dynamic PDF generation so parents create, read, and print custom books.",
        tags: ["Google Gemini", "Next.js", "Firebase", "Stripe", "Lulu Print"],
        accent: "linear-gradient(135deg, #4c1d95 0%, #be185d 100%)",
        link: "https://mysleepyhero.com",
        linkLabel: "Live",
    },
    {
        title: "Snap Route PWA",
        category: "Offline PWA · Maps",
        description:
            "Installable offline-first delivery driver PWA featuring interactive Leaflet route maps, polyline decoding, drag-and-drop stop ordering, vehicle maintenance tracking, and signed-PDF/photo proof of delivery via Google Drive & Sheets.",
        tags: ["Next.js PWA", "Leaflet Maps", "Offline Queue", "Google Drive/Sheets"],
        accent: "linear-gradient(135deg, #1e293b 0%, #0369a1 100%)",
    },
    {
        title: "Agendia",
        category: "Full-Stack · Marketplace",
        description:
            "Service-provider marketplace and appointment scheduling platform with calendar booking, slot management, HERE Maps location lookup, payments, and web push notifications.",
        tags: ["React", "Redux", "Node.js", "MongoDB", "HERE Maps"],
        image: "/projects/agendia.png",
        link: "https://agendia.mx",
        linkLabel: "Live",
    },
];

export default function ProjectsSection() {
    return (
        <section id="projects" className="section projects">
            <div className="container">
                <h2>Selected AI &amp; Full-Stack Projects</h2>
                <p className="subtitle">Production AI systems, MCP servers, LLM workflows, and full-stack web applications.</p>
                <div className="projects-grid">
                    {projects.map((p) => (
                        <Reveal key={p.title}>
                            <article className="project-card">
                                {p.image ? (
                                    <div className="project-image">
                                        <img src={p.image} alt={p.title} />
                                    </div>
                                ) : (
                                    <div className="project-banner" style={{ background: p.accent }}>
                                        <span className="project-category">{p.category}</span>
                                        <span className="project-banner-title">{p.title}</span>
                                    </div>
                                )}
                                <div className="project-body">
                                    <div>
                                        <h3>{p.title}</h3>
                                        <p className="project-desc">{p.description}</p>
                                    </div>
                                    <div className="project-footer">
                                        <div className="tech-tags">
                                            {p.tags.map((tag) => (
                                                <span key={tag} className="tech-tag">{tag}</span>
                                            ))}
                                        </div>
                                        {p.link && (
                                            <div className="project-links">
                                                <a href={p.link} target="_blank" rel="noreferrer">{p.linkLabel ?? "Live"}</a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
