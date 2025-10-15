// components/ProjectCard.tsx

"use client";


import React from "react";

import styles from "./ProjectCard.module.css";


import { motion } from "framer-motion";


type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
};

const ProjectCard = ({ title, description, image }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={styles.card}
    >
      <img src={image} alt={title} className={styles.image} />
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};

const ProjectsPage = () => {
  const projects = [
    { title: "Portfolio Website", description: "A personal portfolio project", image: "/images/portfolio.png" },
    { title: "Todo App", description: "Task management using Redux", image: "/images/todo.png" },
    { title: "Portfolio Website", description: "A personal portfolio project", image: "/images/portfolio.png" },
    { title: "Todo App", description: "Task management using Redux", image: "/images/todo.png" },
  
  ];

  return (
    <div className={styles.container}>
      {projects.map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
    </div>
  );
};

export default ProjectsPage;

