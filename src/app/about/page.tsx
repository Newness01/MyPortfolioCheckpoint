import styles from "@/styles/About.module.css";
import Image from "next/image";
import profilePic from '../../../public/profile.jpg'

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          <Image
            src={profilePic}
            alt="Abosede Soyinka"
            width={250}
            height={250}
            className={styles.image}
          />
        </div>

        <div className={styles.text}>
          <h1>About Me</h1>
          <p>
            Hello! I’m <strong>Abosede Soyinka</strong> — a passionate{" "}
            <strong>Frontend Developer</strong> and tech enthusiast who loves
            creating clean, user-friendly, and responsive web experiences.
          </p>
          <p>
            I enjoy turning complex ideas into smooth and elegant interfaces.
            My journey in tech has been driven by curiosity, creativity, and the
            desire to make technology accessible to everyone.
          </p>
          <p>
            When I’m not coding, you’ll likely find me sharing tech insights on
            social media, helping others learn frontend skills, or experimenting
            with new UI trends.
          </p>
        </div>
      </div>
    </section>
  );
}
