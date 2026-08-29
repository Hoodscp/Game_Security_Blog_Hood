import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, Tag, User, Share2, Shield } from 'lucide-react';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import TableOfContents from '@/components/TableOfContents';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import PostCard from '@/components/PostCard';

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  return {
    title: `${post.title} | HOOD.SEC LAB`,
    description: post.summary,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, post.tags, post.category, 2);

  return (
    <>
      <ReadingProgressBar />
      <div className="container">
        <div style={{ paddingTop: '28px' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
              transition: 'color var(--transition-fast)',
            }}
          >
            <ArrowLeft size={16} />
            <span>목록으로 돌아가기</span>
          </Link>
        </div>

        <div className="article-layout">
          <article className="article-main">
            {/* Article Header */}
            <header className="article-header">
              <div className="article-meta-top">
                <span className="post-category-tag">{post.category}</span>
              </div>

              <h1 className="article-title">{post.title}</h1>

              <div className="article-meta-bar">
                <div className="article-meta-left">
                  <div className="article-meta-item">
                    <User size={15} style={{ color: 'var(--neon-cyan)' }} />
                    <span>{post.author}</span>
                  </div>
                  <div className="article-meta-item">
                    <Calendar size={15} />
                    <span>{post.date}</span>
                  </div>
                  <div className="article-meta-item">
                    <Clock size={15} />
                    <span>{post.readingTime}</span>
                  </div>
                </div>

                <div className="post-tags-list">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/tag/${encodeURIComponent(tag)}`}
                      className="post-tag-item"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            </header>

            {/* Article Markdown HTML Content */}
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />

            {/* Post Bottom Section */}
            <div
              style={{
                marginTop: '48px',
                paddingTop: '32px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield size={18} style={{ color: 'var(--neon-cyan)' }} />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    작성자: <strong style={{ color: 'var(--text-primary)' }}>{post.author}</strong> (HOOD.SEC Lab)
                  </span>
                </div>

                <Link
                  href="/"
                  style={{
                    padding: '8px 16px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-card)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.85rem',
                    color: 'var(--neon-cyan)',
                  }}
                >
                  ← 전체 연구 목록 보기
                </Link>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div style={{ marginTop: '48px' }}>
                  <h3
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: '700',
                      marginBottom: '16px',
                      color: 'var(--text-primary)',
                    }}
                  >
                    🔗 관련 연구 리포트
                  </h3>
                  <div className="posts-grid">
                    {relatedPosts.map((related) => (
                      <PostCard key={related.slug} post={related} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Sticky Table of Contents on the Right */}
          <aside>
            <TableOfContents toc={post.toc} />
          </aside>
        </div>
      </div>
    </>
  );
}
