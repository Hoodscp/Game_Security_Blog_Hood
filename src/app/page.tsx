import { Suspense } from 'react';
import { getAllPosts, getAllCategories, getAllTags, getCategoryTree } from '@/lib/posts';
import Hero from '@/components/Hero';
import PostListWithFilter from '@/components/PostListWithFilter';
import Sidebar from '@/components/Sidebar';

export default function HomePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const categoryTree = getCategoryTree();
  const tags = getAllTags();

  return (
    <div className="container">
      <Hero
        postCount={posts.length}
        categoryCount={categories.length}
        tagCount={tags.length}
      />

      <div className="main-layout">
        {/* Left Sidebar: Profile with Dedenne avatar, Category Tree, Tags */}
        <Sidebar
          categories={categories}
          categoryTree={categoryTree}
          tags={tags}
          totalPosts={posts.length}
        />

        {/* Right Content: Filter & Post Cards List */}
        <section>
          <Suspense fallback={<div style={{ color: 'var(--text-muted)' }}>로딩 중...</div>}>
            <PostListWithFilter posts={posts} categories={categories} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
