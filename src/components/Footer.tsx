import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-text">
          <p>© {new Date().getFullYear()} Game Security Blog _ Hood. All rights reserved.</p>
          <p style={{ fontSize: '0.78rem', marginTop: '4px', color: 'var(--text-muted)' }}>
            본 블로그의 모든 보안 분석 및 리버스 엔지니어링 콘텐츠는 연구 및 방어 목적으로 작성되었습니다.
          </p>
        </div>

        <div className="footer-links">
          <Link href="/disclaimer" className="footer-simple-link">
            보안 면책 조항
          </Link>
        </div>
      </div>
    </footer>
  );
}
