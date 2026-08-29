interface HeroProps {
  postCount: number;
  categoryCount: number;
  tagCount: number;
}

export default function Hero({ postCount, categoryCount, tagCount }: HeroProps) {
  return (
    <section className="hero-section">
      <div className="hero-card">
        <h1 className="hero-title">
          Game Security &amp; Reverse Engineering
        </h1>

        <p className="hero-subtitle">
          윈도우 커널 드라이버, 안티치트 아키텍처, 메모리 무결성 보호 및 네트워크 프로토콜 리버스 엔지니어링을 심도 있게 탐구하는 기술 보안 블로그입니다.
        </p>

        <div className="hero-stats-row">
          <div className="hero-stat-item">
            <span className="hero-stat-value">{postCount}</span>
            <span className="hero-stat-label">연구 리포트</span>
          </div>
          <div className="hero-stat-item">
            <span className="hero-stat-value">{categoryCount}</span>
            <span className="hero-stat-label">분류 카테고리</span>
          </div>
          <div className="hero-stat-item">
            <span className="hero-stat-value">{tagCount}</span>
            <span className="hero-stat-label">등록된 태그</span>
          </div>
        </div>
      </div>
    </section>
  );
}
