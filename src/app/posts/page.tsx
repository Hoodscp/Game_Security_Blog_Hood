import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Terminal, FileCode2 } from 'lucide-react';
import { getAllPosts, getAllCategories, getAllTags } from '@/lib/posts';
import PostListWithFilter from '@/components/PostListWithFilter';

export const metadata = {
  title: '전체 연구 리포트 목록 | Game Security Blog _ Hood',
  description: 'Game Security Blog _ Hood의 모든 게임 보안 분석 및 연구 게시물 아카이브 목록입니다.',
};

export default function PostsArchivePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <div className="container" style={{ padding: '36px 24px 80px', maxWidth: '1000px' }}>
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

      <div
        style={{
          background: 'linear-gradient(135deg, rgba(17, 23, 38, 0.9), rgba(12, 16, 26, 0.95))',
          border: '1px solid var(--border-card)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px 32px',
          marginBottom: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 240, 255, 0.1)',
              border: '1px solid var(--neon-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--neon-cyan)',
            }}
          >
            <Terminal size={22} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
              RESEARCH ARCHIVES
            </span>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              전체 연구 게시글
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            총 <strong style={{ color: 'var(--neon-cyan)' }}>{posts.length}</strong> 건의 리포트
          </span>
        </div>
      </div>

      {/* Clean Post List with Full-width Filter */}
      <Suspense fallback={<div style={{ color: 'var(--text-muted)' }}>로딩 중...</div>}>
        <PostListWithFilter posts={posts} categories={categories} />
      </Suspense>
    </div>
  );
}
