'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import styles from './Navbar.module.css'

export default function Navbar() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    // 로그인 상태 확인
    checkUser()

    // 인증 상태 변경 감지
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    setIsLoggedIn(!!session)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleLogout = async () => {
    const confirmed = confirm('로그아웃 하시겠습니까?')
    if (confirmed) {
      await supabase.auth.signOut()
      alert('로그아웃되었습니다.')
      router.push('/')
    }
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
          <li>
            {!isLoggedIn && (
              <a href="/admin" onClick={closeMenu}>
                로그인
              </a>
            )}
          </li>
        </ul>

        {isLoggedIn && (
          <div className={styles.loginIcon} onClick={handleLogout}>
            Logout
          </div>
        )}
      </div>
    </nav>
  )
}

