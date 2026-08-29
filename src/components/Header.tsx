'use client';

import Link from 'next/link';
import { Shield, Terminal } from 'lucide-react';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand-logo">
          <div className="brand-icon-wrapper">
            <Shield size={20} />
          </div>
          <div>
            <span className="brand-text-main">Game Security Blog _ Hood</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link href="/posts" className="nav-link">
            <Terminal size={16} />
            <span>연구 게시글</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
