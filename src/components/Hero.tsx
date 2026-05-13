import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Revive tu dispositivo con la <span className="text-gradient">mejor tecnología</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Reparación rápida, segura y garantizada. Pantallas, baterías, software y más, con repuestos de calidad premium y técnicos expertos.
          </p>
          <div className={styles.heroActions}>
            <button className="btn btn-primary">Solicitar Reparación</button>
            <button className={styles.btnOutline}>Nuestros Servicios</button>
          </div>
        </div>
        <div className={styles.heroImageWrapper}>
          <div className={styles.imageGlow}></div>
          <Image 
            src="/images/hero.png" 
            alt="Reparación de celulares alta tecnología" 
            width={600} 
            height={400} 
            className={styles.heroImage}
            priority
          />
        </div>
      </div>
    </section>
  );
}
