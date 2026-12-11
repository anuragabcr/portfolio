"use client";

import { motion } from "motion/react";

import AppWrap from "@/app/wrapper/AppWrap";
import MotionWrap from "@/app/wrapper/MotionWrap";
import "./Experience.scss";

const experience = [
  {
    company: "EY",
    title: "Staff, GEN AI & Data Analytics",
    dates: "Feb 2026 – Present",
    employment: "Full-time",
    location: "Bengaluru, India · Hybrid",
    highlights: [
      "Build enterprise GenAI and analytics solutions with Databricks, RAG, SQL, and PySpark.",
      "Cut document-processing effort by 60% with AWS Textract and Lambda workflows, while helping reduce fraud risk.",
      "Productionize AI and data workflows with CI/CD and MLOps practices.",
    ],
  },
  {
    company: "iBind Systems",
    title: "Software Developer I",
    dates: "Jul 2024 – Feb 2026",
    employment: "Full-time",
    location: "Bengaluru, India · Hybrid",
    highlights: [
      "Built Airflow data pipelines and MLOps workflows.",
      "Developed RAG workflows over unstructured enterprise data.",
      "Reduced analytics and model-inference latency by optimizing BigQuery partitioning and queries.",
    ],
  },
  {
    company: "HikeCommerce",
    title: "Full Stack Developer",
    dates: "Oct 2023 – Jul 2024",
    employment: "Full-time",
    location: "Noida, India · On-site",
    highlights: [
      "Built Python backend APIs for e-commerce products.",
      "Prepared data and delivered reporting with SQL and Python.",
      "Defined product data schemas and business KPIs to support analytics and machine learning.",
    ],
  },
  {
    company: "Singalala",
    title: "Junior Software Developer",
    dates: "Jan 2023 – Jun 2023",
    employment: "Internship",
    location: "",
    highlights: [],
  },
];

const Experience = () => (
  <>
    <h2 className="head-text">
      Professional <span>Experience</span>
    </h2>
    <p className="app__experience-intro p-text">
      My work spans full-stack product development, cloud data platforms, and
      applied enterprise GenAI.
    </p>

    <div className="app__experience-list">
      {experience.map((role, index) => (
        <motion.article
          className="app__experience-item"
          key={`${role.company}-${role.title}`}
          whileInView={{ opacity: [0, 1], y: [24, 0] }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <span className="app__experience-marker" aria-hidden="true" />
          <div className="app__experience-card">
            <div className="app__experience-heading">
              <div>
                <h3>{role.title}</h3>
                <p className="app__experience-company">{role.company}</p>
              </div>
              <span className="app__experience-dates">{role.dates}</span>
            </div>
            <p className="app__experience-meta p-text">
              {role.employment}
              {role.location ? ` · ${role.location}` : ""}
            </p>
            {role.highlights.length > 0 && (
              <ul className="app__experience-highlights">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  </>
);

export default AppWrap(
  MotionWrap(Experience, "app__experience"),
  "experience",
  "app__primarybg",
);
