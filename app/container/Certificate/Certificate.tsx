"use client";

import { motion } from "motion/react";

import AppWrap from "@/app/wrapper/AppWrap";
import MotionWrap from "@/app/wrapper/MotionWrap";
import "./Certificate.scss";

const certifications = [
  {
    issuer: "GitHub · Microsoft",
    title: "GitHub Certified: Agentic AI Developer",
    year: "2026",
    initials: "GH",
    href: "https://learn.microsoft.com/api/credentials/share/en-us/anuragabcr/B3A37632436468F1?sharingId=4F1F077A15DD078D",
    linkLabel: "Verify certificate",
  },
  {
    issuer: "Microsoft",
    title: "GitHub Copilot Certification",
    year: "2026",
    initials: "MS",
    href: "https://learn.microsoft.com/api/credentials/share/en-us/anuragabcr/3E77B7AAD73481B6?sharingId=4F1F077A15DD078D",
    linkLabel: "Verify certificate",
  },
  {
    issuer: "Google · Coursera",
    title: "Google Data Analytics Professional Certificate",
    year: "2021",
    initials: "G",
    href: "https://coursera.org/share/73aa0115a1af0cfbe939702de708f7f6",
    linkLabel: "Verify certificate",
  },
];

const eyBadges = [
  {
    title: "Artificial Intelligence — Agentic AI — Bronze",
    detail: "EY · 2026",
    href: "https://www.credly.com/badges/15a7c515-3fc4-4393-b855-e83a3463ca64",
  },
  {
    title: "Agentic AI — Bronze Learning Badge",
    detail: "EY · 2026",
    href: "https://www.credly.com/badges/97653940-46ab-4678-9a73-ea49e1532bf3",
  },
  {
    title: "Data Integration Bronze Badge",
    detail: "EY",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7472134994363117568/",
  },
];

const hackathons = [
  {
    outcome: "Winner",
    title: "EY–Microsoft Hackathon",
    detail: "2026 · Team award",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7536780368033783810/",
  },
  {
    outcome: "Runner-up",
    title: "EY × OpenAI Hackathon",
    detail: "Among 700+ participating teams",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7520469663298822144/",
  },
];

const Certificate = () => (
  <>
    <h2 className="head-text">
      Credentials &amp; <span>Recognition</span>
    </h2>

    <div className="app__recognition-content">
      <section className="app__recognition-section" aria-labelledby="certifications-heading">
        <h3 id="certifications-heading">Selected certifications</h3>
        <div className="app__credential-grid">
          {certifications.map((credential, index) => (
            <motion.a
              className="app__credential-card"
              key={credential.title}
              href={credential.href}
              target="_blank"
              rel="noopener noreferrer"
              whileInView={{ opacity: [0, 1], y: [18, 0] }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <span className="app__credential-mark" aria-hidden="true">
                {credential.initials}
              </span>
              <span className="app__credential-issuer">
                {credential.issuer} · {credential.year}
              </span>
              <h4>{credential.title}</h4>
              <span className="app__credential-link">{credential.linkLabel} ↗</span>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="app__recognition-section" aria-labelledby="ey-badges-heading">
        <h3 id="ey-badges-heading">EY badges</h3>
        <div className="app__badge-list">
          {eyBadges.map((badge) => (
            <a
              className="app__badge-card"
              key={badge.title}
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="app__badge-mark" aria-hidden="true">EY</span>
              <span>
                <strong>{badge.title}</strong>
                <small>{badge.detail}</small>
              </span>
              <span className="app__badge-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="app__recognition-section" aria-labelledby="hackathons-heading">
        <h3 id="hackathons-heading">Hackathon results</h3>
        <div className="app__hackathon-grid">
          {hackathons.map((result) => (
            <a
              className="app__hackathon-card"
              key={result.title}
              href={result.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="app__hackathon-outcome">{result.outcome}</span>
              <strong>{result.title}</strong>
              <small>{result.detail}</small>
            </a>
          ))}
        </div>
      </section>
    </div>
  </>
);

export default AppWrap(
  MotionWrap(Certificate, "app__recognition"),
  "recognition",
  "app__whitebg"
);
