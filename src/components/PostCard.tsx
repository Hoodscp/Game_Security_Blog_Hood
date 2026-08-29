import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import type { PostMetadata } from '@/types/posts';

interface PostCardProps {
  post: PostMetadata;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <div className="post-card-header">
        <span className="post-category-tag">{post.category}</span>
        <div className="post-date-info">
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={13} />
            {post.date}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={13} />
            {post.readingTime}
          </span>
        </div>
      </div>

      <Link href={`/posts/${post.slug}`}>
        <h2 className="post-card-title">{post.title}</h2>
      </Link>

      <p className="post-card-summary">{post.summary}</p>

      <div className="post-card-footer">
        <div className="post-tags-list">
          {post.tags.slice(0, 3).map((tag) => (
            <Link key={tag} href={`/tag/${encodeURIComponent(tag)}`} className="post-tag-item">
              #{tag}
            </Link>
          ))}
          {post.tags.length > 3 && (
            <span className="post-tag-item">+{post.tags.length - 3}</span>
          )}
        </div>

        <Link href={`/posts/${post.slug}`} className="post-read-more">
          <span>리포트 읽기</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
