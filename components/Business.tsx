import styles from './Business.module.css'

export default function Business() {
  return (
    <section id="business" className={styles.section}>
      <h2>
        <p style={{ marginBottom: '4rem' }}></p>
        사업안내
      </h2>
      <p className={styles.description}>
        더지은복지회는 거리에서 소외된 이웃들의 안전다운 삶을 위해서 사회복 활동을 수 있도록
        돕는 소셜 복지 복지기관입니다.
        <br />
        복지의 사각지대에 놓인 분들의 지원을 지원하는 것을 사명으로, 아동과, 성인, 활동 안전 등
        성실한 중심의 서비스를 이어가고 있습니다.
      </p>
      <div className={styles.businessCards}>
        <div className={styles.businessCard}>
          <h3>거리에서 삶으로</h3>
          <p>소외된 이웃에게 온정 나눕니다</p>
          <br />
          <p>
            <span style={{ color: '#999', fontSize: '8pt' }}>
              거리에서 생활하는 분들에게 따뜻한 식사와 생필품을 제공하며,
              <br />
              안전한 잠자리를 찾을 수 있도록 도움을 드립니다.
            </span>
          </p>
        </div>
        <div className={styles.businessCard}>
          <h3>함께 만드는 변화</h3>
          <p>작은 연대가 큰 희망이 됩니다</p>
          <br />
          <p>
            <span style={{ color: '#999', fontSize: '8pt' }}>
              지역사회와 함께 소외계층을 위한 다양한 프로그램을 운영하며,
              <br />
              지속가능한 복지 서비스를 제공합니다.
            </span>
          </p>
        </div>
        <div className={styles.businessCard}>
          <h3>복지, 가장 가까이에서</h3>
          <p>지역과 함께 줄 수 있는 다각도복지</p>
          <br />
          <p>
            <span style={{ color: '#999', fontSize: '8pt' }}>
              복지 사각지대에 있는 분들을 찾아가 맞춤형 서비스를 제공하며,
              <br />
              자립할 수 있도록 지원합니다.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

