# HOOD.SEC // Game Security & Tech Blog

Next.js 15, TypeScript, Vanilla CSS 기반의 게임 보안 & 리버스 엔지니어링 테크 블로그입니다.  
노션(Notion)에서 추출한 Markdown(`.md`) 파일을 `content/posts/` 디렉토리에 추가하면 자동으로 블로그에 등록 및 렌더링됩니다.

---

## ✨ 주요 기능

1. **자동 마크다운 파이프라인 (`content/posts/*.md`)**:
   - YAML Frontmatter 기반 메타데이터(제목, 작성일, 카테고리, 태그, 요약문, 작성자) 자동 파싱
   - Frontmatter가 없는 순수 노션 마크다운도 첫 번째 제목/본문을 감지하여 자동 복구
2. **노션(Notion) 마크다운 요소 완벽 지원**:
   - 노션 이모지 콜아웃 (`💡 Info`, `⚠️ Warning`, `🛑 Danger`, `📝 Note`) 글래스모피즘 박스 변환
   - 다국어 코드 신택스 하이라이팅 (C++, x86-64 Assembly, Python, C#, Bash 등) 및 원클릭 복사
   - 반응형 마크다운 테이블(Table)
   - 투두 체크리스트 (`- [x]`, `- [ ]`)
   - 토글 / 접기 목록 (`<details><summary>`)
   - 블록 수식 및 인라인 수식 표기
3. **사이버 보안 테크 UI/UX**:
   - 다크 흑요석(Obsidian) & 네온 시안/에메랄드 테마
   - 헤더 및 실시간 인스턴트 검색 & 카테고리 필터링
   - 사이드바 (프로필, 카테고리 집계, 태그 클라우드)
   - 스크롤 진행률 표시바 (Reading Progress Bar)
   - 스크롤 추적 인터랙티브 목차 (Sticky Table of Contents)

---

## 🚀 로컬 실행 방법

```bash
# 패키지 설치
npm install

# 개발 서버 실행
npm run dev

# 정적 프로덕션 빌드
npm run build
```

브라우저에서 `http://localhost:3000`으로 접속하여 확인하실 수 있습니다.

---

## 📝 새 포스트 작성 가이드

`content/posts/` 디렉토리에 `.md` 파일을 생성합니다.

```markdown
---
title: "게시물 제목"
date: "2026-08-29"
category: "Anti-Cheat"
tags: ["Game Security", "Reverse Engineering"]
summary: "게시물 요약 설명"
author: "HoodSec"
featured: true
---

# 본문 내용 작성

> 💡 **INFO**: 노션에서 작성한 내용을 그대로 붙여넣으시면 됩니다.
```
