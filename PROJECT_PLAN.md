# 프로젝트 개발 계획서

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 프로젝트명 | 개인 SNS 채널 웹 서비스 (Instagram Clone) |
| 목적 | 인스타그램을 클론하여 개인 SNS 채널을 운영할 수 있는 웹페이지 제작 |
| 배포 환경 | Vercel (Frontend / Backend 분리 배포) |
| 데이터베이스 | Supabase |
| 코드 관리 | GitHub |

---

## 2. 기술 스택

### Frontend
- **프레임워크**: React + Vite
- **배포**: Vercel (별도 Project)
- **스타일링**: Tailwind CSS (또는 CSS Modules)
- **상태 관리**: Zustand 또는 React Query

### Backend
- **언어/프레임워크**: Python + FastAPI
- **API 문서**: Swagger (FastAPI 내장)
- **배포**: Vercel (별도 Project)

### 인프라 / 외부 서비스
- **인증**: Supabase Authentication (Email 기반)
- **데이터베이스**: Supabase (PostgreSQL)
- **스토리지**: Supabase Storage (이미지 업로드)
- **버전 관리**: GitHub

---

## 3. 디렉토리 구조

```
workspace/
├── frontend/          # React + Vite 앱
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── stores/
│   │   └── utils/
│   ├── public/
│   └── package.json
│
├── backend/           # FastAPI 앱
│   ├── app/
│   │   ├── routers/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── main.py
│   └── requirements.txt
│
└── PRD.md
```

---

## 4. 핵심 기능 명세

### 4.1 회원가입 및 로그인
- Supabase Authentication Email 방식 사용
- 이메일 인증 링크 발송
- 로그인 / 로그아웃 / 비밀번호 재설정
- JWT 토큰 기반 세션 관리

### 4.2 내 피드 보기
- 로그인한 사용자의 게시물 목록 표시
- 프로필 정보 (아바타, 닉네임, 게시물 수) 노출
- 무한 스크롤 또는 페이지네이션

### 4.3 피드 탐색 (Explore)
- 모든 사용자의 최신 게시물 피드 노출
- 사용자 검색 기능
- 인기 게시물 / 최신 게시물 필터링

### 4.4 새 피드 만들기
- 텍스트 입력
- 이미지 업로드 (Supabase Storage 활용)
- 게시물 수정 / 삭제

### 4.5 댓글로 소통하기
- 게시물별 댓글 작성 / 조회 / 삭제
- 댓글 작성자 표시

---

## 5. 데이터베이스 스키마 (Supabase / PostgreSQL)

### users (Supabase Auth 기본 테이블 활용)
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | uuid | 사용자 고유 ID |
| email | text | 이메일 |
| created_at | timestamp | 가입일 |

### profiles
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | uuid (FK → users.id) | 사용자 ID |
| username | text | 닉네임 |
| avatar_url | text | 프로필 이미지 URL |
| bio | text | 자기소개 |

### posts
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | uuid | 게시물 ID |
| user_id | uuid (FK → users.id) | 작성자 ID |
| content | text | 본문 내용 |
| image_url | text | 이미지 URL |
| created_at | timestamp | 작성일 |

### comments
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | uuid | 댓글 ID |
| post_id | uuid (FK → posts.id) | 게시물 ID |
| user_id | uuid (FK → users.id) | 작성자 ID |
| content | text | 댓글 내용 |
| created_at | timestamp | 작성일 |

---

## 6. API 엔드포인트 (FastAPI)

### Auth
| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | /auth/signup | 회원가입 |
| POST | /auth/login | 로그인 |
| POST | /auth/logout | 로그아웃 |

### Profile
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | /profiles/{user_id} | 프로필 조회 |
| PUT | /profiles/{user_id} | 프로필 수정 |

### Posts
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | /posts | 전체 피드 조회 |
| GET | /posts/me | 내 피드 조회 |
| GET | /posts/{post_id} | 단일 게시물 조회 |
| POST | /posts | 게시물 작성 |
| PUT | /posts/{post_id} | 게시물 수정 |
| DELETE | /posts/{post_id} | 게시물 삭제 |

### Comments
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | /posts/{post_id}/comments | 댓글 목록 조회 |
| POST | /posts/{post_id}/comments | 댓글 작성 |
| DELETE | /comments/{comment_id} | 댓글 삭제 |

---

## 7. 디자인 시스템

### 컬러 팔레트
- **메인 톤**: Cloud Dancer 계열 — 중성 톤, 흙빛(Earthy) 팔레트
- **포인트**: 웜 베이지 / 테라코타 계열
- **배경**: 오프화이트, 크림
- **텍스트**: 차콜 / 딥 브라운

### 타이포그래피
- **헤드라인**: 키네틱 타이포그래피 — 움직이는 폰트로 개성 표현
- **본문**: 가독성 높은 세리프 또는 산세리프 조합
- **구현 도구**: CSS Animation / GSAP / Framer Motion

### 인터랙션
- **WebGL 기반 인터랙티브 모델** 활용 (Three.js 또는 Spline)
- 스크롤 기반 애니메이션
- 마이크로 인터랙션 (버튼 hover, 이미지 전환 등)

### 설계 원칙
- 고대비 팔레트로 접근성 극대화 (WCAG AA 이상 준수)
- 최적화된 이미지(WebP, lazy loading)로 탄소발자국 최소화
- 지속 가능한 웹 디자인 지향

---

## 8. 개발 단계 (Sprint 계획)

### Phase 1 — 기반 구축 (1~2주)
- [ ] GitHub 레포지토리 생성 및 폴더 구조 설정
- [ ] Supabase 프로젝트 생성 및 DB 스키마 설계
- [ ] FastAPI 기본 설정 및 Vercel 배포 테스트
- [ ] React + Vite 기본 설정 및 Vercel 배포 테스트

### Phase 2 — 인증 기능 (1~2주)
- [ ] Supabase Auth 연동 (회원가입 / 로그인 / 로그아웃)
- [ ] 인증 상태 관리 (React Context 또는 Zustand)
- [ ] 보호된 라우트 구현

### Phase 3 — 핵심 기능 개발 (2~3주)
- [ ] 게시물 CRUD API (FastAPI)
- [ ] 이미지 업로드 (Supabase Storage)
- [ ] 피드 목록 / 상세 페이지 (Frontend)
- [ ] 내 피드 / 탐색 페이지 (Frontend)
- [ ] 댓글 기능

### Phase 4 — 디자인 구현 (1~2주)
- [ ] 디자인 시스템 적용 (컬러, 타이포그래피)
- [ ] 키네틱 타이포그래피 구현
- [ ] WebGL 인터랙티브 요소 구현
- [ ] 반응형 레이아웃 (모바일 / 데스크탑)

### Phase 5 — 마무리 및 최적화 (1주)
- [ ] 이미지 최적화 (WebP 변환, lazy loading)
- [ ] 성능 테스트 및 개선
- [ ] 접근성 검수 (WCAG)
- [ ] 최종 배포 및 도메인 연결

---

## 9. 배포 전략

| 구분 | 플랫폼 | 비고 |
|------|--------|------|
| Frontend | Vercel Project A | `frontend/` 폴더 연결 |
| Backend | Vercel Project B | `backend/` 폴더 연결, Python runtime |
| DB / Auth / Storage | Supabase | 환경 변수로 API Key 관리 |
| 환경 변수 | Vercel Dashboard | `.env` 파일은 Git에 포함하지 않음 |

---

## 10. 리스크 및 대응 방안

| 리스크 | 대응 방안 |
|--------|-----------|
| Vercel Python 런타임 제한 | FastAPI를 Serverless Function으로 변환, 또는 Railway/Render로 대체 검토 |
| 이미지 용량 과부하 | Supabase Storage 용량 모니터링, 업로드 크기 제한 설정 |
| WebGL 성능 이슈 | 저사양 기기 대응 fallback UI 제공 |
| Supabase 무료 플랜 한계 | 사용량 모니터링 후 유료 플랜 전환 기준 설정 |
