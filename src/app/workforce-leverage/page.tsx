import styles from '../subpage.module.css';
import Link from 'next/link';

export default function WorkforceLeveragePage() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.homeLink}>Home</Link>
      <h1 className={styles.title}>Workforce Leverage</h1>
        <iframe
          width="800"
          height="450"
          src="https://www.youtube.com/embed/jfqAj7RRww8?si=62ithBOSS1kxvuFo"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      <p className={styles.narrative}>
        This page provides detailed information about Workforce Leverage. 
        Our initiatives focus on empowering individuals and communities through strategic workforce development programs.
        We aim to bridge skill gaps, foster innovation, and create sustainable career pathways for the overlooked and underestimated.
      </p>
      <div className={styles.buttonContainer}>

        <button className={`${styles.button} ${styles.buttonLogin}`}>Login</button>
        <button className={`${styles.button} ${styles.buttonStart}`}>Start</button>
      </div>
    </main>
  );
}
