import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="/" aria-label="GeoWizr home">
          <span className={styles.mark} aria-hidden="true" />
          GeoWizr
        </a>
        <p className={styles.tagline}>Learn the world by its clues.</p>
      </header>

      <section className={styles.mapStage} aria-labelledby="map-heading">
        <div className={styles.coordinates} aria-hidden="true">
          00° 00′ 00″ N&nbsp;&nbsp; 000° 00′ 00″ E
        </div>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Field guide / 001</p>
          <h1 id="map-heading">Read the road. Place the world.</h1>
          <p className={styles.description}>
            Explore the visual clues that turn an unfamiliar road into a place
            you can recognize.
          </p>
        </div>
        <p className={styles.status}>Interactive atlas coming next</p>
      </section>
    </main>
  );
}
