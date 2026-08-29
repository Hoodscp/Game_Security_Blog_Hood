import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Folder } from 'lucide-react';
import { getAllPosts, getAllCategories, getAllTags, getCategoryTree } from '@/lib/posts';
import PostListWithFilter from '@/components/PostListWithFilter';
import Sidebar from '@/components/Sidebar';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({
    category: encodeURIComponent(cat.name),
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: rawCategory } = await params;
  const category = decodeURIComponent(rawCategory);
  
  const allPosts = getAllPosts();
  const categories = getAllCategories();
  const categoryTree = getCategoryTree();
  const tags = getAllTags();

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
          <Folder size={24} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
            CATEGORY ARCHIVE
          </span>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {category}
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
          <Suspense fallback={<div style={{ color: 'var(--text-muted)' }}>로딩 중...</div>}>
            <PostListWithFilter
              posts={allPosts}
              categories={categories}
              initialCategory={category}
            />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
