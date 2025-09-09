import Link from 'next/link'
import { useState } from 'react'
import styles from '../styles/Header.module.scss'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link href="/" className={styles.logoText}>
            BetterReplica
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className={`${styles.nav} ${isOpen ? styles.open : ''}`}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/about-us" className={styles.navLink}>About Us</Link>
          <Link href="/mortgage-calculator" className={styles.navLink}>Calculator</Link>
          <Link href="/start" className={styles.navLink}>Start</Link>
        </nav>

        {/* Hamburger Button */}
        <button 
          className={styles.hamburger} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className={isOpen ? styles.barOpen : ''}></span>
          <span className={isOpen ? styles.barOpen : ''}></span>
          <span className={isOpen ? styles.barOpen : ''}></span>
        </button>
      </div>
    </header>
  )
}
