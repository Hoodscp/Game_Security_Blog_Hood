import Link from 'next/link';
import { ArrowLeft, ShieldAlert, FileText, CheckCircle2, AlertTriangle, Scale } from 'lucide-react';

export const metadata = {
  title: '보안 면책 조항 (Security Disclaimer) | Game Security Blog _ Hood',
  description: 'Game Security Blog _ Hood의 보안 연구, 분석 콘텐츠 및 코드에 관한 법적 고지 및 면책 조항입니다.',
};

export default function DisclaimerPage() {
  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: '900px' }}>
      <div style={{ marginBottom: '24px' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
          }}
        >
          <ArrowLeft size={16} />
          <span>메인 홈으로 돌아가기</span>
        </Link>
      </div>

      <header
        style={{
          background: 'linear-gradient(135deg, rgba(17, 23, 38, 0.9), rgba(12, 16, 26, 0.95))',
          border: '1px solid var(--border-card)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px',
          marginBottom: '40px',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 240, 255, 0.1)',
              border: '1px solid var(--neon-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--neon-cyan)',
            }}
          >
            <Scale size={22} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
              LEGAL &amp; SECURITY POLICY
            </span>
            <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              보안 면책 조항 (Security Disclaimer)
            </h1>
          </div>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
          <strong>Game Security Blog _ Hood</strong>(이하 "본 블로그")에 게시된 모든 기술 문서, 리버스 엔지니어링 분석, 개념 증명(PoC) 코드 및 관련 자료에 대한 법적 고지 및 책임 제한 규정입니다.
        </p>
      </header>

      <div className="article-content" style={{ fontSize: '0.98rem', lineHeight: '1.85' }}>
        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={18} style={{ color: 'var(--neon-cyan)' }} />
            1. 학술 연구 및 방어적 교육 목적 (Educational &amp; Defensive Purpose)
          </h2>
          <p>
            본 블로그에 게시되는 모든 게시물은 소프트웨어 보안 연구, 안티치트 기술 발전, 취약점 완화 방안 연구 및 시스템 아키텍처 이해를 위한 <strong>순수 학술·교육·방어적 목적</strong>으로만 제공됩니다.
          </p>
          <div className="notion-callout callout-info">
            <div className="callout-icon">💡</div>
            <div className="callout-content">
              게시된 리버스 엔지니어링 및 메모리 보호 분석은 게임 개발사 및 보안 연구원이 공격자들의 기법을 이해하고 더 견고한 방어 체계를 구축할 수 있도록 지원하는 것을 목표로 합니다.
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={18} style={{ color: 'var(--neon-amber)' }} />
            2. 불법적 악용 및 상업적 부정 사용 금지 (Prohibition of Misuse)
          </h2>
          <p>
            본 블로그에서 제공하는 정보, 소스 코드 또는 개념 증명(PoC)을 바탕으로 허가받지 않은 대상에 대한 침해, 비인가 프로그램(치트/핵) 제작 및 유포, 시스템 무단 침입, 데이터 변조 등 <strong>정보통신망법 및 관련 법률을 위반하는 일체의 행위를 엄격히 금지</strong>합니다.
          </p>
          <div className="notion-callout callout-warning">
            <div className="callout-icon">⚠️</div>
            <div className="callout-content">
              독자가 본 블로그의 정보를 활용하여 발생시킨 모든 불법 행위, 민·형사상 법적 책임 및 제3자에 대한 손해는 전적으로 행위자 본인에게 있으며, 본 블로그의 운영자(Hood)는 이에 대해 어떠한 법적 책임도 지지 않습니다.
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--neon-emerald)' }} />
            3. 책임 있는 공개 정책 (Responsible Disclosure)
          </h2>
          <p>
            본 블로그는 특정 상용 게임이나 라이브 서비스 중인 프로그램의 치명적인 제로데이(0-day) 취약점을 무단으로 공개하지 않습니다. 연구 중 발견된 보안 취약점은 해당 개발사 또는 보안 담당자에게 사전 통보하고, 적절한 패치 및 조치가 완료된 이후 개념적/원리적 수준에서만 기술합니다.
          </p>
        </section>

        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={18} style={{ color: 'var(--neon-cyan)' }} />
            4. 지식재산권 및 상표권 고지 (Intellectual Property &amp; Trademarks)
          </h2>
          <p>
            문서 내에 언급된 모든 제품명, 상표, 게임 명칭 및 로고는 해당 소유권자의 지식재산입니다. 본 블로그에서의 언급은 단순 분석 및 식별 목적(Fair Use)으로만 사용됩니다.
          </p>
        </section>

        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Scale size={18} style={{ color: 'var(--neon-purple)' }} />
            5. 문의 및 이의 제기 (Contact for Concerns)
          </h2>
          <p>
            게시물과 관련된 보안 우려 사항, 권리 침해 신고 또는 기술적 문의는 아래 공식 연락처로 문의해 주시면 신속하게 검토 후 조치하겠습니다.
          </p>
          <ul>
            <li><strong>Email</strong>: <a href="mailto:godpd440@naver.com" className="article-link">godpd440@naver.com</a></li>
            <li><strong>Author</strong>: Hood (Game Security Researcher)</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
