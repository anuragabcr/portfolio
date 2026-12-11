"use client";
import { motion } from "motion/react";

import AppWrap from "@/app/wrapper/AppWrap";
import MotionWrap from "@/app/wrapper/MotionWrap";
import "./Work.scss";

const projects = [
  {
    title: "PPG Enterprise Multi-Agent AI Platform",
    category: "Agentic AI platform",
    description:
      "A production-grade Databricks platform for configuring and operating domain-specific AI agents across enterprise use cases.",
    highlights: [
      "Enabled 10+ domain-specific agents with a reusable YAML configuration framework.",
      "Built 70+ enterprise RAG and ETL pipelines to process large document collections.",
      "Set up CI/CD with Databricks Asset Bundles and Azure DevOps, and built reusable components for agent integration and deployment.",
    ],
    tags: ["Databricks", "Agentic AI", "RAG", "MLOps", "Azure DevOps"],
  },
  {
    title: "CIMMIE — Change Impact Mapping, Insights & Execution",
    category: "GenAI + automation",
    description:
      "An end-to-end platform that automates enterprise change-impact assessments, from document review and interviews to decision-ready insights.",
    highlights: [
      "Built a voice-and-text interview agent with LangGraph, Azure-hosted GPT, and FAISS for adaptive questions and context-aware follow-ups.",
      "Delivered the production application with React, FastAPI, PostgreSQL, Azure Storage, and vector search.",
      "Automated context extraction, stakeholder onboarding, interview scheduling, and the generation of insights, transcripts, and heatmaps, with human review.",
    ],
    tags: ["LangGraph", "Azure-hosted GPT", "FAISS", "FastAPI", "React"],
  },
  {
    title: "SAP Query Chatbot",
    category: "Agentic AI · SAP",
    description:
      "An SAP-integrated agent for querying application roles and transaction codes, validating access conflicts, and managing requests.",
    highlights: [
      "Queried application roles and transaction codes with an SQL agent.",
      "Validated user roles and segregation-of-duties conflicts; supported access-request workflows.",
      "Added usage and query-performance analytics to guide improvements.",
    ],
    tags: ["SAP", "SQL", "Agentic AI", "LLMs", "Analytics"],
  },
  {
    title: "AI-Powered E-commerce Listing Content",
    category: "Generative AI + NLP",
    description:
      "Automates product-detail extraction and SEO-ready listing copy from images and source data.",
    highlights: [
      "Generated SEO-ready descriptions and listing details for e-commerce products.",
      "Extracted product attributes from images and prefilled listing fields, reducing manual entry.",
      "Let users review and edit generated content before submission.",
    ],
    tags: ["Generative AI", "NLP", "Image recognition", "E-commerce", "SEO"],
  },
  {
    title: "NLP Classification & Summarization",
    category: "NLP + machine learning",
    description:
      "Fine-tuned BERT models for domain-specific classification and summarization, with inference deployed on GCP.",
    highlights: [
      "Fine-tuned pretrained BERT models for domain-specific text classification.",
      "Built preprocessing, tokenization, and evaluation workflows in Python.",
      "Deployed inference on GCP with automated data ingestion and preprocessing.",
    ],
    tags: ["BERT", "Transformers", "Python", "NLP", "GCP"],
  },
];

const Work = () => (
  <>
    <h2 className="head-text">
      Selected <span>Projects</span>
    </h2>
    <p className="app__work-intro p-text">
      Selected work across enterprise AI, data platforms, and workflow
      automation.
    </p>

    <div className="app__work-portfolio">
      {projects.map((project, index) => (
        <motion.article
          className="app__project-card"
          key={project.title}
          whileInView={{ opacity: [0, 1], y: [24, 0] }}
          transition={{ duration: 0.45, delay: index * 0.06 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="app__project-kicker">
            <span>0{index + 1}</span>
            <span>{project.category}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="app__project-description">{project.description}</p>
          <ul className="app__project-highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <div className="app__project-tags" aria-label="Technologies">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  </>
);

export default AppWrap(MotionWrap(Work, "app__works"), "work", "app__whitebg");
