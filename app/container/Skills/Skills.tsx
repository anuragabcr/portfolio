"use client";

import { motion } from "motion/react";

import AppWrap from "@/app/wrapper/AppWrap";
import MotionWrap from "@/app/wrapper/MotionWrap";
import "./Skills.scss";

const skillGroups = [
  {
    title: "Agentic AI & Machine Learning",
    skills: [
      "Agentic AI",
      "Multi-agent systems",
      "LLMs",
      "RAG pipelines",
      "LangChain",
      "LangGraph",
      "FAISS",
      "NLP",
      "Transformers",
      "scikit-learn",
      "MLflow",
    ],
  },
  {
    title: "Data & Analytics",
    skills: [
      "SQL",
      "Python",
      "PySpark",
      "Pandas",
      "NumPy",
      "BigQuery",
      "Databricks",
      "ETL pipelines",
      "Power BI",
      "Tableau",
    ],
  },
  {
    title: "Cloud & MLOps",
    skills: [
      "Azure",
      "GCP",
      "AWS",
      "MLOps",
      "Azure DevOps",
      "Databricks Asset Bundles",
      "CI/CD",
      "Docker",
      "AWS Textract",
      "AWS Lambda",
    ],
  },
  {
    title: "Software Engineering",
    skills: [
      "Python",
      "FastAPI",
      "React",
      "JavaScript",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Streamlit",
      "YAML",
      "Git",
    ],
  },
];

const Skills = () => (
  <>
    <h2 className="head-text">
      Tools &amp; <span>Skills</span>
    </h2>
    <p className="app__skills-intro p-text">
      Technologies I use across AI applications, data platforms, and product
      engineering.
    </p>

    <div className="app__skills-content">
      {skillGroups.map((group, index) => (
        <motion.section
          className="app__skills-group"
          key={group.title}
          whileInView={{ opacity: [0, 1], y: [20, 0] }}
          transition={{ duration: 0.4, delay: index * 0.06 }}
          viewport={{ once: true, amount: 0.2 }}
          aria-labelledby={`skills-${index}`}
        >
          <h3 id={`skills-${index}`}>{group.title}</h3>
          <ul className="app__skills-tags">
            {group.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </motion.section>
      ))}
    </div>
  </>
);

export default AppWrap(
  MotionWrap(Skills, "app__skills"),
  "skills",
  "app__whitebg"
);
