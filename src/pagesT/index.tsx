import Image from "next/image";
import styles from "@/styles/Home.module.css";
import profilePic from "../../public/profile.jpg";

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h1 className={styles.title}>👋 Hi, I’m <span>Abosede Soyinka</span></h1>
          <p className={styles.subtitle}>
            Frontend Developer | Tech Enthusiast | Creative Designer
          </p>
          <a href="/projects" className={styles.button}>View My Work</a>
        </div>
        <div className={styles.imageContainer}>
          <Image
            src={profilePic}
            alt="Abosede Soyinka"
            width={250}
            height={250}
            className={styles.profile}
            priority
          />
        </div>
      </div>
    </section>
  );
}
