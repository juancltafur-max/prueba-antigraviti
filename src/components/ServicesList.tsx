import Image from 'next/image';
import styles from './ServicesList.module.css';

const services = [
  {
    id: 1,
    title: 'Cambio de Pantalla',
    description: 'Reemplazo de pantallas rotas o con fallos táctiles con repuestos originales o calidad OEM.',
    image: '/images/screen.png',
  },
  {
    id: 2,
    title: 'Reemplazo de Batería',
    description: 'Instalación de baterías nuevas para solucionar problemas de carga y rendimiento de tu equipo.',
    image: '/images/battery.png',
  },
  {
    id: 3,
    title: 'Diagnóstico de Hardware',
    description: 'Revisión completa de componentes internos, conectores, cámaras y micrófonos.',
    image: '/images/hero.png', // Reusing hero image for now
  }
];

export default function ServicesList() {
  return (
    <section className={styles.servicesSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2>Nuestros <span className="text-gradient">Servicios</span></h2>
          <p>Soluciones rápidas y efectivas para que tu dispositivo vuelva a funcionar como nuevo.</p>
        </div>
        
        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div key={service.id} className={`glass-panel ${styles.serviceCard}`}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className={styles.serviceImage}
                />
              </div>
              <div className={styles.cardContent}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className={styles.cardBtn}>Saber más →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
