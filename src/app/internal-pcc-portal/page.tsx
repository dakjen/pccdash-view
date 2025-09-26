import styles from '../subpage.module.css';
import Link from 'next/link';

export default function InternalPCCPortalPage() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.homeLink}>Home</Link>
      <h1 className={styles.title}>Internal PCC Portal</h1>
      <p className={styles.narrative}>
        Welcome to the Internal PCC Portal. 
        This secure area provides our team with essential resources, tools, and communications 
        to streamline operations and enhance collaboration across all projects.
      </p>
      <div className={styles.buttonContainer}>

        <button className={`${styles.button} ${styles.buttonLogin}`}>Login</button>
        <button className={`${styles.button} ${styles.buttonStart}`}>Start</button>
      </div>
    </main>
  );
}
