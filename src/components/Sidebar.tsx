'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Github, Mail, Folder, Tag, ChevronRight, ChevronDown, FolderOpen, ExternalLink, FileText } from 'lucide-react';
import type { CategoryTreeNode } from '@/types/posts';

interface SidebarProps {
  categories?: { name: string; count: number }[];
  categoryTree?: CategoryTreeNode[];
  tags: { name: string; count: number }[];
  totalPosts: number;
}

export default function Sidebar({
  categories = [],
  categoryTree = [],
  tags,
  totalPosts,
}: SidebarProps) {
  // If categoryTree isn't provided directly, create a fallback tree
  const treeData =
    categoryTree.length > 0
      ? categoryTree
      : categories.map((c) => ({ name: c.name, count: c.count, posts: [] }));

  // Collapsible state for each category (default all open)
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    treeData.forEach((cat) => {
      initial[cat.name] = true;
    });
    return initial;
  });

  const toggleCategory = (catName: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [catName]: !prev[catName],
    }));
  };

  return (
    <aside className="sidebar">
      {/* Profile Card -> Links to /posts/about-me */}
      <div className="sidebar-widget profile-card">
        <Link href="/posts/about-me" className="profile-clickable-area" title="About Me 포스트로 이동">
          <div className="profile-avatar-wrapper">
            {/* Dedenne Hacker Avatar (Circular) */}
            <img
              src="/images/profile-avatar.jpg"
              alt="Hood Profile Avatar"
              className="profile-avatar-img"
            />
          </div>
          <h3 className="profile-name">
            Hood
            <ExternalLink size={12} style={{ marginLeft: '6px', opacity: 0.6 }} />
          </h3>
          <p className="profile-role">Game Security Researcher</p>
          <p className="profile-bio">
            Windows Internals, Anti-Cheat 분석, 메모리 보호 기법 및 리버스 엔지니어링을 연구합니다.
          </p>
          <div className="profile-badge-link">
            <span>About Me 자세히 보기 →</span>
          </div>
        </Link>

        {/* Circular Profile Action Buttons (GitHub & Email) */}
        <div className="profile-links">
          <a
            href="https://github.com/Hoodscp/Game_Security_Blog_Hood"
            target="_blank"
            rel="noopener noreferrer"
            className="profile-link-btn"
            title="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href="mailto:godpd440@naver.com"
            className="profile-link-btn"
            title="Email: godpd440@naver.com"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>

      {/* Category Tree Widget - Interactive Collapsible Tree */}
      <div className="sidebar-widget">
        <h4 className="widget-title">
          <Folder size={15} />
          <span>Category</span>
        </h4>

        <div className="category-tree-container">
          {/* Root node */}
          <div className="tree-root-item">
            <FolderOpen size={14} className="tree-root-icon" />
            <Link href="/posts" className="tree-root-label">
              <span>root / all_posts</span>
              <span className="tree-badge-count">{totalPosts}</span>
            </Link>
          </div>

          {/* Child Category Branches (Expandable / Collapsible) */}
          <div className="category-tree-list">
            {treeData.map((cat) => {
              const isOpen = openCategories[cat.name] ?? true;
              const displayPosts = cat.posts.slice(0, 5);
              const hasMorePosts = cat.posts.length > 5;

              return (
                <div key={cat.name} className="tree-category-branch">
                  <div className="tree-category-header">
                    <button
                      className="tree-toggle-btn"
                      onClick={() => toggleCategory(cat.name)}
                      aria-label="Toggle category"
                      type="button"
                    >
                      {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    <Link
                      href={`/posts?category=${encodeURIComponent(cat.name)}`}
                      className="tree-category-name-link"
                    >
                      <span>{cat.name}</span>
                      <span className="tree-badge-count">{cat.count}</span>
                    </Link>
                  </div>

                  {/* Sub-posts when expanded */}
                  {isOpen && (
                    <ul className="tree-post-sublist">
                      {displayPosts.map((p, pIdx) => {
                        const isLastPost = pIdx === displayPosts.length - 1 && !hasMorePosts;
                        return (
                          <li key={p.slug} className="tree-post-item">
                            <span className="tree-sub-connector">{isLastPost ? '└─' : '├─'}</span>
                            <Link href={`/posts/${p.slug}`} className="tree-post-link" title={p.title}>
                              <FileText size={12} className="tree-post-icon" />
                              <span className="tree-post-title-text">{p.title}</span>
                            </Link>
                          </li>
                        );
                      })}

                      {/* View More if > 5 posts */}
                      {hasMorePosts && (
                        <li className="tree-post-item tree-post-more">
                          <span className="tree-sub-connector">└─</span>
                          <Link
                            href={`/posts?category=${encodeURIComponent(cat.name)}`}
                            className="tree-post-more-link"
                          >
                            <span>더보기 ({cat.posts.length - 5}개 더)...</span>
                          </Link>
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tag Cloud Widget */}
      <div className="sidebar-widget">
        <h4 className="widget-title">
          <Tag size={15} />
          <span>Tags</span>
        </h4>
        <div className="sidebar-tag-cloud">
          {tags.map((tag) => (
            <Link
              key={tag.name}
              href={`/tag/${encodeURIComponent(tag.name)}`}
              className="sidebar-tag"
            >
              #{tag.name} ({tag.count})
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
