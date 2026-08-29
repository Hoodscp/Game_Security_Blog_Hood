import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import hljs from 'highlight.js';
import type { PostMetadata, TableOfContentItem, PostDetail, CategoryTreeNode } from '@/types/posts';

export type { PostMetadata, TableOfContentItem, PostDetail, CategoryTreeNode };

const postsDirectory = path.join(process.cwd(), 'content', 'posts');

// Calculate estimated reading time in Korean/English
function calculateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes}분 읽기`;
}

// Slugify string for anchor IDs
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\uAC00-\uD7A3-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

// Ensure posts directory exists
function ensureDirectory() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

export function getAllPosts(): PostMetadata[] {
  ensureDirectory();
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      // Fallback title from first H1 if frontmatter title is missing
      let title = data.title;
      if (!title) {
        const h1Match = content.match(/^#\s+(.+)$/m);
        title = h1Match ? h1Match[1] : slug.replace(/-/g, ' ');
      }

      // Fallback summary from first paragraph if missing
      let summary = data.summary;
      if (!summary) {
        const paragraphs = content
          .replace(/^---[\s\S]*?---/, '')
          .split(/\n\n+/)
          .map((p) => p.replace(/[#*`_~[\]()]/g, '').trim())
          .filter((p) => p.length > 20);
        summary = paragraphs[0] ? paragraphs[0].slice(0, 160) + '...' : '';
      }

      const tags: string[] = Array.isArray(data.tags)
        ? data.tags
        : typeof data.tags === 'string'
        ? data.tags.split(',').map((t) => t.trim())
        : [];

      return {
        slug,
        title: title || 'Untitled Post',
        date: data.date ? String(data.date).slice(0, 10) : '2026-08-29',
        category: data.category || 'General',
        tags,
        summary: summary || 'No summary available.',
        author: data.author || 'HoodSec',
        coverImage: data.coverImage || '',
        featured: Boolean(data.featured),
        readingTime: calculateReadingTime(content),
      };
    });

  // Sort posts by date descending
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getCategoryTree(): CategoryTreeNode[] {
  const posts = getAllPosts();
  const treeMap: Record<string, { slug: string; title: string }[]> = {};
  for (const post of posts) {
    if (!treeMap[post.category]) {
      treeMap[post.category] = [];
    }
    treeMap[post.category].push({ slug: post.slug, title: post.title });
  }
  return Object.entries(treeMap).map(([name, categoryPosts]) => ({
    name,
    count: categoryPosts.length,
    posts: categoryPosts,
  }));
}

export function getAllCategories(): { name: string; count: number }[] {
  const posts = getAllPosts();
  const categoryCounts: Record<string, number> = {};
  for (const post of posts) {
    categoryCounts[post.category] = (categoryCounts[post.category] || 0) + 1;
  }
  return Object.entries(categoryCounts).map(([name, count]) => ({ name, count }));
}

export function getAllTags(): { name: string; count: number }[] {
  const posts = getAllPosts();
  const tagCounts: Record<string, number> = {};
  for (const post of posts) {
    for (const tag of post.tags) {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    }
  }
  return Object.entries(tagCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function getRelatedPosts(currentSlug: string, tags: string[], category: string, limit = 2): PostMetadata[] {
  const allPosts = getAllPosts().filter((p) => p.slug !== currentSlug);
  
  // Score posts based on matching tags and category
  const scored = allPosts.map((post) => {
    let score = 0;
    if (post.category === category) score += 3;
    for (const tag of post.tags) {
      if (tags.includes(tag)) score += 2;
    }
    return { post, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.post);
}

export function getPostBySlug(slug: string): PostDetail | null {
  ensureDirectory();
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  // Extract Table of Contents from H2 and H3 headings
  const toc: TableOfContentItem[] = [];
  
  // Custom Markdown parsing and HTML enhancement
  const renderer = new marked.Renderer();

  // Custom Heading renderer with anchor IDs and TOC extraction
  renderer.heading = ({ text, depth }: { text: string; depth: number }) => {
    // Strip inner HTML tags from anchor ID
    const plainText = text.replace(/<[^>]*>/g, '').trim();
    const id = slugify(plainText) || `heading-${toc.length + 1}`;
    
    if (depth === 2 || depth === 3) {
      toc.push({
        id,
        text: plainText,
        level: depth,
      });
    }

    return `
      <h${depth} id="${id}" class="article-heading heading-${depth}">
        <span class="heading-anchor-symbol">#</span>
        <span class="heading-text">${text}</span>
      </h${depth}>
    `;
  };

  // Custom Code block renderer with Highlight.js and Copy UI
  renderer.code = ({ text, lang }: { text: string; lang?: string }) => {
    const validLanguage = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
    let highlighted = '';
    try {
      if (validLanguage !== 'plaintext') {
        highlighted = hljs.highlight(text, { language: validLanguage }).value;
      } else {
        highlighted = hljs.highlightAuto(text).value;
      }
    } catch {
      highlighted = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    const displayLang = (lang || 'code').toUpperCase();
    return `
      <div class="code-block-wrapper" data-lang="${displayLang}">
        <div class="code-header">
          <div class="code-window-dots">
            <span class="dot dot-red"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
          </div>
          <span class="code-lang-badge">${displayLang}</span>
          <button class="code-copy-btn" onclick="navigator.clipboard.writeText(decodeURIComponent('${encodeURIComponent(text)}')).then(() => { this.classList.add('copied'); setTimeout(() => this.classList.remove('copied'), 2000); })" title="Copy code" type="button">
            <span class="copy-default">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="0" ry="0"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              <span>복사</span>
            </span>
            <span class="copy-success">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>완료</span>
            </span>
          </button>
        </div>
        <pre><code class="hljs language-${validLanguage}">${highlighted}</code></pre>
      </div>
    `;
  };

  // Custom Table renderer with scroll wrapper
  renderer.table = (token) => {
    let headerHtml = '';
    for (const cell of token.header) {
      const alignStyle = cell.align ? ` style="text-align: ${cell.align}"` : '';
      headerHtml += `<th${alignStyle}>${cell.text}</th>`;
    }
    let bodyHtml = '';
    for (const row of token.rows) {
      bodyHtml += '<tr>';
      for (const cell of row) {
        const alignStyle = cell.align ? ` style="text-align: ${cell.align}"` : '';
        bodyHtml += `<td${alignStyle}>${cell.text}</td>`;
      }
      bodyHtml += '</tr>';
    }
    return `
      <div class="table-container">
        <table class="article-table">
          <thead><tr>${headerHtml}</tr></thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>
    `;
  };

  // Custom Blockquote / Notion Callout renderer
  renderer.blockquote = ({ text }: { text: string }) => {
    const trimmed = text.trim();
    if (trimmed.includes('💡') || trimmed.includes('[!TIP]') || trimmed.includes('[!INFO]')) {
      return `<div class="notion-callout callout-info"><div class="callout-icon">💡</div><div class="callout-content">${text}</div></div>`;
    }
    if (trimmed.includes('⚠️') || trimmed.includes('[!WARNING]')) {
      return `<div class="notion-callout callout-warning"><div class="callout-icon">⚠️</div><div class="callout-content">${text}</div></div>`;
    }
    if (trimmed.includes('🛑') || trimmed.includes('[!DANGER]') || trimmed.includes('[!CAUTION]')) {
      return `<div class="notion-callout callout-danger"><div class="callout-icon">🛑</div><div class="callout-content">${text}</div></div>`;
    }
    if (trimmed.includes('📝') || trimmed.includes('[!NOTE]')) {
      return `<div class="notion-callout callout-note"><div class="callout-icon">📝</div><div class="callout-content">${text}</div></div>`;
    }
    return `<blockquote class="article-blockquote">${text}</blockquote>`;
  };

  // Custom List item renderer with To-Do checklist support
  renderer.listitem = (item) => {
    let rawText = item.text;
    if (item.task) {
      const isChecked = item.checked;
      const cleanText = rawText.replace(/^\[[ xX]\]\s*/, '');
      return `
        <li class="task-list-item ${isChecked ? 'task-checked' : ''}">
          <input type="checkbox" ${isChecked ? 'checked' : ''} disabled class="task-checkbox" />
          <span>${cleanText}</span>
        </li>
      `;
    }
    return `<li>${rawText}</li>`;
  };

  // Custom Link renderer with external icon/attributes
  renderer.link = ({ href, title, text }) => {
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const titleAttr = title ? ` title="${title}"` : '';
    return `<a href="${href}"${titleAttr}${targetAttr} class="article-link">${text}${isExternal ? ' <span class="external-icon">↗</span>' : ''}</a>`;
  };

  // Pre-process LaTeX Math equations
  let processedContent = content
    // Block math $$ ... $$
    .replace(/\$\$([\s\S]*?)\$\$/g, (_match, eq) => {
      return `<div class="math-block"><span class="math-label">MATH</span><code>${eq.trim()}</code></div>`;
    })
    // Inline math $ ... $ (avoid matching $$)
    .replace(/(?<!\$)\$([^$\n]+)\$(?!\$)/g, (_match, eq) => {
      return `<span class="math-inline"><code>${eq.trim()}</code></span>`;
    });

  // Parse markdown
  const contentHtml = marked.parse(processedContent, { renderer, gfm: true, breaks: true }) as string;

  // Fallback title from first H1 if frontmatter title is missing
  let title = data.title;
  if (!title) {
    const h1Match = content.match(/^#\s+(.+)$/m);
    title = h1Match ? h1Match[1] : slug.replace(/-/g, ' ');
  }

  const tags: string[] = Array.isArray(data.tags)
    ? data.tags
    : typeof data.tags === 'string'
    ? data.tags.split(',').map((t) => t.trim())
    : [];

  return {
    slug,
    title: title || 'Untitled Post',
    date: data.date ? String(data.date).slice(0, 10) : '2026-08-29',
    category: data.category || 'General',
    tags,
    summary: data.summary || '',
    author: data.author || 'HoodSec',
    coverImage: data.coverImage || '',
    featured: Boolean(data.featured),
    readingTime: calculateReadingTime(content),
    contentHtml,
    toc,
  };
}
