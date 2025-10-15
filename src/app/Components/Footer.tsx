import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Abosede Soyinka. All Rights Reserved.</p>
      <p>
        Built with <span>❤️</span> using <strong>Next.js</strong>
      </p>
    </footer>
  );
};

export default Footer;
