import styles from './UnderConstructionNotice.module.css';

// Temporary Phase 1 page: replaced by the desktop shell in Phase 2.
export default function UnderConstructionNotice() {
  return (
    <main className={styles.screen}>
      <section className={styles.window} aria-labelledby="notice-title">
        <header className={styles.titlebar}>
          <h1 id="notice-title" className={styles.title}>VaporOS</h1>
        </header>
        <div className={styles.body}>
          <p className={styles.name}>Cláudio Ramos</p>
          <p className={styles.role}>Desenvolvedor Full Stack · Full Stack Developer</p>
          <p>Portfólio em construção — a área de trabalho chega em breve.</p>
          <p lang="en"><em>Portfolio under construction — the desktop is coming soon.</em></p>
        </div>
      </section>
    </main>
  );
}
