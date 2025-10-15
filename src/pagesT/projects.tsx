import { Project } from "@/types";
import ProjectCard from "@/app/projects/page";

import styles from "@/styles/Projects.module.css";

const projects: Project[] = [
  {
    title: "Mood App",
    image: "/project1.jpg",
    description: "A mood-tracking app built with JavaScript and DOM manipulation.",
  },
  {
    title: "Student Result Manager",
    image: "/project2.jpg",
    description: "A result management system for student grading and performance tracking.",
  },
  {
    title: "Task Tracker",
    image: "/project3.jpg",
    description: "A task management web app with local storage persistence.",
  },
];

export default function Projects() {
  return (
    <section className={styles.projectsSection}>
      <h1 className={styles.heading}>🚀 My Projects</h1>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div key={index} className={styles.card}>
            <img src={project.image} alt={project.title} className={styles.image} />
            <div className={styles.info}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}