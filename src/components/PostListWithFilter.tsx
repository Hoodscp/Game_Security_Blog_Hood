'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, FolderKanban } from 'lucide-react';
import type { PostMetadata } from '@/types/posts';
import PostCard from './PostCard';

interface PostListWithFilterProps {
  posts: PostMetadata[];
  categories: { name: string; count: number }[];
  initialCategory?: string;
}

export default function PostListWithFilter({
  posts,
  categories,
  initialCategory = 'All',
}: PostListWithFilterProps) {
  const searchParams = useSearchParams();
  const queryCategory = searchParams ? searchParams.get('category') : null;

  const [selectedCategory, setSelectedCategory] = useState<string>(
    queryCategory || initialCategory
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (queryCategory) {
      setSelectedCategory(queryCategory);
    }
  }, [queryCategory]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category.toLowerCase() === selectedCategory.toLowerCase();

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const matchesSearch =
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query)) ||
        post.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <div className="post-list-container">
      <div className="filter-search-container">
        {/* Search Input */}
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="포스트 제목, 태그, 키워드로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                fontSize: '0.8rem',
              }}
            >
              지우기
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="category-pills">
          <button
            className={`category-pill ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            전체 ({posts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`category-pill ${selectedCategory.toLowerCase() === cat.name.toLowerCase() ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Post Grid */}
      {filteredPosts.length > 0 ? (
        <div className="posts-grid">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
          }}
        >
          <FolderKanban size={40} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>검색 결과가 없습니다</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            다른 검색어를 입력하시거나 카테고리 필터를 '전체'로 변경해 보세요.
          </p>
        </div>
      )}
    </div>
  );
}
