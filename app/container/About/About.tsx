"use client";
import { motion } from "motion/react";
import Image from "next/image";

import AppWrap from "@/app/wrapper/AppWrap";
import MotionWrap from "@/app/wrapper/MotionWrap";
import { images } from "@/app/constants";
import "./About.scss";

const abouts = [
  {
    title: "Generative AI & NLP",
    description:
      "Building LLM workflows, RAG systems, semantic search, and NLP experiences that make unstructured data useful.",
    imgUrl: images.about01,
  },
  {
    title: "Data Engineering",
    description:
      "Creating SQL and PySpark pipelines, shaping product data, and building analytics with BigQuery.",
    imgUrl: images.about02,
  },
  {
    title: "Cloud & MLOps",
    description:
      "Working across Databricks, GCP, Azure, and AWS with CI/CD to move data and AI workflows into production.",
    imgUrl: images.about03,
  },
  {
    title: "Full-Stack Engineering",
    description:
      "Building Python APIs and React applications, with a full-stack foundation across product teams.",
    imgUrl: images.about04,
  },
];

const About = () => {
  return (
    <>
      <h2 className="head-text">
        From complex data to <span>useful AI products</span>
      </h2>

      <p className="app__about-intro p-text">
        I’m a GenAI and data professional with 3+ years across machine learning,
        analytics, and software engineering. I build LLM-powered tools,
        multi-agent systems, RAG pipelines, and production-ready data workflows
        for enterprise teams.
      </p>

      <div className="app__profiles">
        {abouts.map((about, index) => (
          <motion.div
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5, type: "tween" }}
            className="app__profile-item"
            key={about.title + index}
          >
            <Image src={about.imgUrl} alt={about.title} />
            <h2 className="bold-text" style={{ marginTop: 20 }}>
              {about.title}
            </h2>
            <p className="p-text" style={{ marginTop: 10 }}>
              {about.description}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default AppWrap(MotionWrap(About, "app__about"), "about", "app_whitebg");
