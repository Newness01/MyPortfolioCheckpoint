// components/BackToTop.tsx
"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react"; // Optional, install lucide-react for icons
import styles from "./BackToTop.module.css";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button className={styles.backToTop} onClick={scrollToTop}>
          <ArrowUp size={22} />
        </button>
      )}
    </>
  );
};

export default BackToTop;
