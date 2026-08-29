import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Tag } from 'lucide-react';
import { getAllPosts, getAllCategories, getAllTags, getCategoryTree } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';

interface TagPageProps {
  params: Promise<{
    tag: string;
  }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((t) => ({
    tag: encodeURIComponent(t.name),
  }));
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag: rawTag } = await params;
  const tag = decodeURIComponent(rawTag);

  const allPosts = getAllPosts();
  const categories = getAllCategories();
  const categoryTree = getCategoryTree();
  const tags = getAllTags();

  const matchingPosts = allPosts.filter((post) =>
    post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );

  return (
    <div className="container" style={{ padding: '36px 24px' }}>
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
          <span>전체 포스트 목록으로</span>
        </Link>
      </div>

      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-card)',
          borderRadius: '0px',
          padding: '24px 32px',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--neon-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--neon-cyan)',
          }}
        >
          <Tag size={24} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
            TAG ARCHIVE (#{matchingPosts.length} posts)
          </span>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            #{tag}
          </h1>
        </div>
      </div>

      <div className="main-layout">
        <Sidebar
          categories={categories}
          categoryTree={categoryTree}
          tags={tags}
          totalPosts={allPosts.length}
        />

        <section>
          {matchingPosts.length > 0 ? (
            <div className="posts-grid">
              {matchingPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>이 태그가 지정된 포스트가 없습니다.</p>
          )}
        </section>
      </div>
    </div>
  );
}
