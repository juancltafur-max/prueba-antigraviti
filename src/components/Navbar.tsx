"use client";

import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          Cell<span className="text-gradient">Repair</span>
        </Link>

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <Link href="/" className={styles.navLink}>Inicio</Link>
            </li>
            <li className={styles.navItem}>
              <Link href="#servicios" className={styles.navLink}>Servicios</Link>
            </li>
            <li 
              className={styles.navItem} 
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button 
                className={`${styles.navLink} ${styles.dropdownTrigger}`}
                onClick={toggleDropdown}
                aria-expanded={isDropdownOpen}
              >
                Equipos Nuevos
                <svg className={styles.dropdownIcon} width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div className={`glass-panel ${styles.dropdownMenu}`}>
                  <ul className={styles.dropdownList}>
                    <li>
                      <Link href="/equipos/smartphones" className={styles.dropdownItem}>
                        <div className={styles.itemTitle}>Smartphones</div>
                        <div className={styles.itemDesc}>Últimos modelos de todas las marcas</div>
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipos/tablets" className={styles.dropdownItem}>
                        <div className={styles.itemTitle}>Tablets y iPads</div>
                        <div className={styles.itemDesc}>Para trabajo y entretenimiento</div>
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipos/accesorios" className={styles.dropdownItem}>
                        <div className={styles.itemTitle}>Accesorios</div>
                        <div className={styles.itemDesc}>Cargadores, fundas y audífonos</div>
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipos/ofertas" className={styles.dropdownItem}>
                        <div className={styles.itemTitle}>Ofertas Especiales</div>
                        <div className={styles.itemDesc}>Equipos con descuento</div>
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </li>
            <li className={styles.navItem}>
              <Link href="#contacto" className={styles.navLink}>Contacto</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
