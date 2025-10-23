'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './Navbar.module.css'

export default function Navbar() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleAdminClick = () => {
    router.push('/admin')
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <a href="#home" className={styles.logo}>
          더지은 복지회
        </a>
        
        <div
          className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}>
          <li>
            <a href="#business" onClick={closeMenu}>
              사업안내
            </a>
          </li>
          <li>
            <a href="#gallery" onClick={closeMenu}>
              활동 갤러리
            </a>
          </li>
          <li>
            <a href="#location" onClick={closeMenu}>
              오시는길
            </a>
          </li>
        </ul>

        <div className={styles.loginIcon} onClick={handleAdminClick}>
          Admin
        </div>
      </div>
    </nav>
  )
}

