"use client";

import { motion } from "motion/react";
import Image from "next/image";

import AppWrap from "@/app/wrapper/AppWrap";
import { images } from "@/app/constants";
import "./Header.scss";

const proofPoints = [
  { value: "3+", label: "years in AI & analytics" },
  { value: "10+", label: "domain-specific agents" },
  { value: "70+", label: "RAG & ETL pipelines" },
];

const focusAreas = ["Agentic AI", "Enterprise RAG", "Data platforms"];

const Header = () => (
  <section className="app__header">
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="app__header-copy"
    >
      <p className="app__header-eyebrow">
        <span aria-hidden="true" /> Staff, Data &amp; Analytics <b>at EY</b>
      </p>

      <h1 className="app__header-title">
        Enterprise AI, <span>built for real work.</span>
      </h1>

      <p className="app__header-lead">
        I build agentic AI systems, RAG pipelines, and data products that
        simplify complex enterprise workflows.
      </p>

      <div className="app__header-actions">
        <a className="app__header-primary" href="#work">
          Explore selected work <span aria-hidden="true">↘</span>
        </a>
        <a
          className="app__header-secondary"
          href="https://www.linkedin.com/in/anuragabcr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Connect on LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>

    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
      className="app__header-visual"
    >
      <div className="app__header-portrait-glow" aria-hidden="true" />
      <Image
        src={images.profile}
        alt="Portrait of Anurag Kumar"
        priority
        sizes="(max-width: 900px) 80vw, 45vw"
        className="app__header-portrait"
      />
      <div className="app__header-focus-card">
        <p>Current focus</p>
        <ul>
          {focusAreas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </div>
    </motion.div>

    <dl className="app__header-proof">
      {proofPoints.map((point) => (
        <div key={point.label}>
          <dt>{point.value}</dt>
          <dd>{point.label}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default AppWrap(Header, "home", "");
