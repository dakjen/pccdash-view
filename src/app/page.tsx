import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  return (
    <main className={styles.main}>
        <h1 className={styles.title}>PCC Services Dashboard</h1>
        <p className={styles.description}>
          We unlock economic opportunity for the overlooked and underestimated.
        </p>
        <div className={styles.buttonContainer}>
          <Link href="/workforce-leverage" className={`${styles.button} ${styles.buttonOne}`}>Workforce Leverage</Link>
          <Link href="/firm-advantage" className={`${styles.button} ${styles.buttonTwo}`}>Firm Advantage</Link>
          <Link href="/heighten-the-hustle" className={`${styles.button} ${styles.buttonThree}`}>Heighten the Hustle</Link>
          <Link href="/internal-pcc-portal" className={`${styles.button} ${styles.buttonFour}`}>Internal PCC Portal</Link>
        </div>
    </main>
  );
}
