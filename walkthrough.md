# Game Security & Tech Blog Walkthrough

A high-performance, cybersecurity-themed Markdown blog built with Next.js 15, TypeScript, and vanilla CSS design tokens. Placing any `.md` file into `content/posts/` automatically registers it, renders all Notion-exported elements (Callouts, Tables, Checklists, Math, Code Highlighting, Collapsibles), and creates dynamic Table of Contents (TOC) with scroll tracking.

---

## 🎨 블로그 디자인 및 기능 검증

### 1. 블로그 메인 홈 디자인 (Cyber Obsidian Theme)
- **Hero & Lab Banner**: 연구 통계(리포트 수, 카테고리 수, 등록된 태그 수) 및 네온 시안/에메랄드 포인트.
- **실시간 검색 & 카테고리 필터**: 제목, 태그, 요약문 대상 실시간 인스턴트 검색.
- **사이드바**: 연구원 프로필, 카테고리별 포스트 수 카운터, 태그 클라우드, 마크다운 업로드 안내.

![블로그 메인 홈 레이아웃](C:/Users/11211/.gemini/antigravity-ide/brain/60058cc9-fea3-45a5-a7b4-6acf606fb036/blog_home_page_1788012525377.png)

---

### 2. 노션(Notion) 마크다운 요소 렌더링 검증

````carousel
![노션 콜아웃 (💡 Info, ⚠️ Warning)](C:/Users/11211/.gemini/antigravity-ide/brain/60058cc9-fea3-45a5-a7b4-6acf606fb036/callouts_section_1788012579219.png)
<!-- slide -->
![위험/메모 콜아웃 및 C++ 코드 블록 신택스 하이라이팅](C:/Users/11211/.gemini/antigravity-ide/brain/60058cc9-fea3-45a5-a7b4-6acf606fb036/danger_note_and_cpp_code_1788012631708.png)
<!-- slide -->
![마크다운 표(Table) 및 투두 체크리스트](C:/Users/11211/.gemini/antigravity-ide/brain/60058cc9-fea3-45a5-a7b4-6acf606fb036/table_and_checklist_1788012802049.png)
<!-- slide -->
![인용구(Blockquote) 및 수식(Math Equation)](C:/Users/11211/.gemini/antigravity-ide/brain/60058cc9-fea3-45a5-a7b4-6acf606fb036/blockquotes_and_math_1788012916166.png)
````

---

### 3. 브라우저 세션 동작 영상 (TOC 스크롤 및 원클릭 복사)

![블로그 동작 및 인터랙션 시연](C:/Users/11211/.gemini/antigravity-ide/brain/60058cc9-fea3-45a5-a7b4-6acf606fb036/blog_design_walkthrough_1788012500817.webp)

---

## 📁 새 포스트 작성 & 업로드 방법 (Notion 연동)

새로운 게시물을 업로드하려면 [content/posts](file:///c:/Users/11211/Documents/GitHub/Game_Security_Blog_Hood/content/posts) 디렉토리에 `.md` 파일을 넣기만 하면 됩니다.

### 권장 마크다운 템플릿:
```markdown
---
title: "게시물 제목을 입력하세요"
date: "2026-08-29"
category: "Anti-Cheat"
tags: ["Game Security", "Reverse Engineering", "Memory"]
summary: "게시물의 요약문을 작성합니다."
author: "HoodSec"
featured: true
---

# 🚀 본문 시작

노션에서 작성한 내용을 그대로 붙여넣으시면 됩니다.

> 💡 **INFO: 정보 콜아웃**
> 노션의 전구, 경고 이모지 콜아웃이 완벽하게 렌더링됩니다.

```cpp
// 코드 블록도 자동으로 하이라이팅 및 복사 버튼이 생성됩니다.
```
```

> [!NOTE]
> 만약 Frontmatter(`---`로 둘러싸인 상단 메타데이터)가 없더라도, 파서가 자동으로 본문의 첫 번째 `# 제목`과 첫 단락을 인식하여 제목 및 요약문으로 대체해 줍니다.
