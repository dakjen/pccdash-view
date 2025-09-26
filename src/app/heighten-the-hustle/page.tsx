import styles from '../subpage.module.css';
import Link from 'next/link';

export default function HeightenTheHustlePage() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.homeLink}>Home</Link>
      <h1 className={styles.title}>Heighten the Hustle</h1>
      <p className={styles.narrative}>
        Not everyone is seeking a paycheck—in many, there’s ambition for more. Heighten the Hustle is PCC’s entrepreneur-elevation arm. Entrepreneurs in this program receive business training, mentorship, coaching, pitch opportunities, and even seed capital. The curriculum (designed by PCC’s leadership) gives structure, validation, and momentum to side hustles and early-stage ventures.

        Impact on real lives: A woman selling handcrafted goods or running a small food business gains clearer direction, critical feedback, capital, and the confidence to scale. Her business becomes not just extra income but a foundation for independence and generational wealth.
      </p>
      <div className={styles.buttonContainer}>

        <button className={`${styles.button} ${styles.buttonLogin}`}>Login</button>
        <button className={`${styles.button} ${styles.buttonStart}`}>Start</button>
      </div>
    </main>
  );
}
