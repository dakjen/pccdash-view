import styles from '../subpage.module.css';
import Link from 'next/link';

export default function FirmAdvantagePage() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.homeLink}>Home</Link>
      <h1 className={styles.title}>Firm Advantage</h1>
      <p className={styles.narrative}>
        Firm Advantage is built for the small businesses, especially MBEs and WBEs, that rarely get a seat at the table. Through this arm, PCC opens doors to subcontracting opportunities, connects firms to projects and mentors, and gives guidance to navigate complex procurement systems. It’s empowerment: giving nascent firms the tools to compete, win contracts, grow revenue, hire people, and craft a sustainable legacy.

        Impact on real lives: A small construction company might finally land a major public project, hire additional hands, and stabilize its cash flow. The owner, often juggling challenges alone, gains mentoring, access, and legitimacy. Their success ripples, creating jobs and role models in their community.
      </p>
      <div className={styles.buttonContainer}>

        <button className={`${styles.button} ${styles.buttonLogin}`}>Login</button>
        <button className={`${styles.button} ${styles.buttonStart}`}>Start</button>
      </div>
    </main>
  );
}
