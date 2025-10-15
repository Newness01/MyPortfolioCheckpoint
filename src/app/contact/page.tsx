import styles from "@/styles/Contact.module.css";

export default function Contact() {
  return (
    <div className={styles.contactContainer}>
      <h1>Contact Me</h1>
      <form>
        {/* Example input */}
        <input type="text" placeholder="Your Name" />
        <button className={styles.button}>Send</button>
      </form>
    </div>
  );
}
