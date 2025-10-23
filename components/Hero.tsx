'use client'

import styles from './Hero.module.css'

export default function Hero() {
  const copyAccount = () => {
    const accountNumber = '34230104153988'
    navigator.clipboard.writeText(accountNumber).then(() => {
      alert('후원 계좌가 복사되었습니다.')
    })
  }

  return (
    <section id="home" className={styles.hero}>
      <h1>
        작은 공간에서 큰 마음으로,
        <br />
        더 나은 내일을 함께 만들어갑니다.
      </h1>
      <div className={styles.donationInfo}>
        <span>
          <strong>후원계좌</strong>
        </span>
        <span className={styles.donationAccount}>국민은행 342301-04-153988</span>
        <span>예금주: 사단법인 더지은복지</span>
        <button className={styles.copyBtn} onClick={copyAccount}>
          📋
        </button>
      </div>
    </section>
  )
}

