"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">Abosede<span>Soyinka</span></Link>
      </div>

      <div className={styles.links}>
        <Link href="/" className={pathname === "/" ? styles.active : ""}>Home</Link>
        <Link href="/about" className={pathname === "/about" ? styles.active : ""}>About</Link>
        <Link href="/projects" className={pathname === "/projects" ? styles.active : ""}>Projects</Link>
        <Link href="/contact" className={pathname === "/contact" ? styles.active : ""}>Contact</Link>
      </div>
    </nav>
  );
}
