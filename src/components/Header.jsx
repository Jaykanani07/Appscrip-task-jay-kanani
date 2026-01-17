import styles from "@/styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      {/* LEFT LOGO */}
      <div className={styles.left}>
        <img src="/images/logo.png" alt="Logo" className={styles.logo} />
      </div>

      {/* CENTER NAV */}
      <nav className={styles.nav}>
        <span className={styles.navItem}>SHOP</span>
        <span className={styles.navItem}>SKILLS</span>
        <span className={styles.navItem}>STORIES</span>
        <span className={styles.navItem}>ABOUT</span>
        <span className={styles.navItem}>CONTACT US</span>
      </nav>

      {/* RIGHT ICONS */}
      <div className={styles.right}>
        <span className={styles.icon}>🔍</span>
        <span className={styles.icon}>♡</span>
        <span className={styles.icon}>👜</span>
        <span className={styles.lang}>ENG ▾</span>
      </div>
    </header>
  );
}
