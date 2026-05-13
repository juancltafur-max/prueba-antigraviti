import styles from './ContactForm.module.css';

export default function ContactForm() {
  return (
    <section className={styles.contactSection}>
      <div className="container">
        <div className={`glass-panel ${styles.contactContainer}`}>
          <div className={styles.contactInfo}>
            <h2>¿Tienes un equipo averiado?</h2>
            <p>Déjanos tus datos y el problema que presenta tu dispositivo. Nuestro equipo de expertos te contactará a la brevedad con un diagnóstico preliminar y presupuesto estimado.</p>
            
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📍</span>
                <span>Av. Tecnológica 123, Ciudad</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📞</span>
                <span>+1 234 567 890</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>✉️</span>
                <span>soporte@cellrepair.com</span>
              </div>
            </div>
          </div>
          
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Nombre completo</label>
              <input type="text" id="name" placeholder="Ej. Juan Pérez" required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="phone">Teléfono</label>
              <input type="tel" id="phone" placeholder="Ej. +1 234 567 890" required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="device">Modelo del Dispositivo</label>
              <input type="text" id="device" placeholder="Ej. iPhone 13 Pro, Samsung S22..." required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="message">Descripción del problema</label>
              <textarea id="message" rows={4} placeholder="La pantalla no enciende, la batería dura poco..." required></textarea>
            </div>
            
            <button type="button" className={`btn btn-primary ${styles.submitBtn}`}>
              Enviar Consulta
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
