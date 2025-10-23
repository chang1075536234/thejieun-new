import styles from './Location.module.css'

export default function Location() {
  return (
    <section id="location" className={styles.section}>
      <h2>오시는 길</h2>
      <p className={styles.description}>
        더지은복지회를 방문하시거나 문의사항이 있으시면 언제든 연락주세요.
      </p>
      <div className={styles.locationContent}>
        <div className={styles.mapContainer}>
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/map-uuDucYuzLr90z9r4JcgiM2PAbUbLDz.png"
            alt="더지은복지회 위치"
          />
        </div>
        <div className={styles.locationInfo}>
          <h3>주소</h3>
          <p>(우 06308) 서울 강남구 개포로24길 21 더지은복지회</p>

          <h3>연락처</h3>
          <p>02-535-1866</p>

          <h3>운영시간</h3>
          <p>
            평일 <strong>09:00 - 18:00</strong>
            <br />
            주말/공휴일 <strong>09:00 - 18:00</strong>
            <br />
            점심시간 <strong>12:00 - 13:00</strong>
            <br />
            <span style={{ color: '#999', fontSize: '12pt' }}>
              ※ 방문 전 사전 연락 바랍니다.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

