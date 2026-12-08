import React from "react";
import Reveal from "./Reveal";

const experiences = [
    {
        title: "Senior Full-Stack AI Engineer",
        company: "Nordstrom",
        logo: "/logos/nordstrom-logo.svg",
        date: "Sep 2025 — Present",
        bullets: [
            "Adopted and scaled AI-assisted engineering workflows with Claude Code for rapid debugging, refactoring, and code optimization across complex production codebases.",
            "Diagnosed and resolved critical memory leaks and performance bottlenecks, improving application stability and runtime efficiency.",
            "Led migration of core service deployments and CI/CD pipelines (Docker, Kubernetes, Terraform) from GitLab to GitHub Actions.",
        ],
    },
    {
        title: "Senior Full-Stack Engineer",
        company: "Wix",
        logo: "/logos/wix-logo.jpg",
        date: "Oct 2023 — Feb 2025",
        bullets: [
            "Led the end-to-end rewrite of the Wix App Installer used by millions of users, owning full-stack architecture across the Installer and Dev-Center platforms.",
            "Improved build stability and release processes through automated testing, CI/CD enhancements, and modular TypeScript architecture.",
            "Partnered closely with product and design teams to deliver high-performance, accessible web experiences.",
        ],
    },
    {
        title: "Senior Full-Stack Engineer / Tech Lead",
        company: "NetApp",
        logo: "/logos/netapp-logo.jpg",
        date: "Apr 2020 — Oct 2023",
        bullets: [
            "Served as Tech Lead and focal point for the Israel R&D team; recruited, onboarded, and mentored developers across India and Slovakia.",
            "Architected and built a company-wide UI Component Library adopted across multiple cloud products in 3 countries, cutting feature delivery time by ~40%.",
            "Led two flagship cloud modernization initiatives (Cloud Tiering and Cloud Sync) to modernize legacy front-ends and streamline cloud migrations.",
        ],
    },
    {
        title: "Full-Stack Engineer",
        company: "UI - Human Factors Ltd.",
        logo: "/logos/ui-logo.png",
        date: "Nov 2018 — Apr 2020",
        bullets: [
            "Delivered full-stack and front-end web applications for enterprise and startup clients in Agile/SCRUM teams using React, TypeScript, and Node.js.",
            "Clewmed (MedTech Startup): Built a rapid investor-ready MVP from concept to live demo in weeks.",
            "Zerto (Enterprise Backup & DR, acquired by HPE): Independently developed complex backup plan creation and disaster recovery flows.",
            "Motorola & NICE Systems / ECI Telecom: Built consumer modem configuration UIs and enterprise front-end modules.",
        ],
    },
];

export default function ExperienceSection() {
    return (
        <section id="experience" className="section experience">
            <div className="container">
                <h2>Experience</h2>
                <div className="experience-list">
                    {experiences.map((e) => (
                        <Reveal key={e.company}>
                            <div className="experience-item">
                                <div className="exp-left">
                                    <img src={e.logo} alt={e.company} className="company-logo" />
                                </div>
                                <div className="exp-right">
                                    <h3>{e.title}</h3>
                                    <span className="meta">{e.company} | {e.date}</span>
                                    <ul>
                                        {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}