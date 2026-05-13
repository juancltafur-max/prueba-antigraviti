import Hero from '@/components/Hero';
import ServicesList from '@/components/ServicesList';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <ServicesList />
        <ContactForm />
      </main>
      <footer style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)' }}>
        <p>© {new Date().getFullYear()} CellRepair. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}
