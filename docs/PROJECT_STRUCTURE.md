# 프로젝트 구조 설계서

## 📋 개요

본 문서는 Next.js, Prisma, PostgreSQL을 사용한 회원제 게시판 시스템의 구조와 설계 방향을 상세히 기술합니다.

## 🏗 아키텍처 개요

### 전체 시스템 아키텍처

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (Next.js)     │◄──►│   (API Routes)  │◄──►│   (PostgreSQL)  │
│   - React       │    │   - JWT Auth    │    │   - Prisma ORM  │
│   - Tailwind    │    │   - Validation  │    │   - Docker      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 기술 스택별 역할

#### Frontend Layer
- **Next.js 14**: React 기반 풀스택 프레임워크
- **TypeScript**: 타입 안정성 보장
- **Tailwind CSS**: 유틸리티 기반 스타일링
- **Lucide React**: 아이콘 라이브러리

#### Backend Layer
- **Next.js API Routes**: RESTful API 엔드포인트
- **JWT**: 토큰 기반 인증
- **Zod**: 스키마 검증
- **bcryptjs**: 비밀번호 암호화

#### Database Layer
- **PostgreSQL**: 관계형 데이터베이스
- **Prisma**: ORM 및 타입 안전 쿼리
- **Docker**: 컨테이너화된 데이터베이스

## 📁 디렉토리 구조

```
member-board/
├── 📁 docs/                    # 문서
│   ├── PROJECT_STRUCTURE.md
│   └── SETUP_MANUAL.md
│
├── 📁 prisma/                  # 데이터베이스 관련
│   ├── schema.prisma          # 데이터베이스 스키마
│   └── seed.ts               # 시드 데이터
│
├── 📁 src/                     # 소스 코드
│   ├── 📁 app/                # Next.js App Router
│   │   ├── 📁 api/           # API 라우트
│   │   │   ├── 📁 auth/      # 인증 관련 API
│   │   │   │   ├── register/
│   │   │   │   ├── login/
│   │   │   │   ├── logout/
│   │   │   │   └── me/
│   │   │   ├── 📁 users/     # 사용자 관련 API
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   └── 📁 posts/     # 게시글 관련 API
│   │   │       ├── route.ts
│   │   │       └── [id]/
│   │   │
│   │   ├── 📁 auth/          # 인증 페이지
│   │   │   ├── login/
│   │   │   └── register/
│   │   │
│   │   ├── 📁 posts/         # 게시판 페이지
│   │   │   ├── page.tsx      # 게시글 목록
│   │   │   ├── create/       # 글쓰기
│   │   │   └── [id]/         # 게시글 상세
│   │   │
│   │   ├── 📁 users/         # 사용자 페이지
│   │   │   ├── page.tsx      # 사용자 목록
│   │   │   └── [id]/         # 사용자 상세
│   │   │
│   │   ├── globals.css       # 글로벌 스타일
│   │   ├── layout.tsx        # 루트 레이아웃
│   │   └── page.tsx          # 홈 페이지
│   │
│   ├── 📁 components/         # React 컴포넌트
│   │   ├── 📁 layout/        # 레이아웃 컴포넌트
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   └── 📁 ui/            # UI 컴포넌트
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       └── Textarea.tsx
│   │
│   ├── 📁 lib/               # 유틸리티 라이브러리
│   │   ├── auth.ts           # 인증 관련 함수
│   │   ├── prisma.ts         # Prisma 클라이언트
│   │   ├── utils.ts          # 공통 유틸리티
│   │   └── validations.ts    # Zod 스키마
│   │
│   └── middleware.ts         # Next.js 미들웨어
│
├── 📄 .env.local             # 환경 변수
├── 📄 docker-compose.yml     # Docker 설정
├── 📄 package.json           # 패키지 정보
├── 📄 tailwind.config.js     # Tailwind 설정
├── 📄 tsconfig.json          # TypeScript 설정
└── 📄 README.md              # 프로젝트 설명
```

## 🗃 데이터베이스 설계

### ERD (Entity Relationship Diagram)

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│      User       │    │      Post       │    │    Comment      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (PK)         │    │ id (PK)         │    │ id (PK)         │
│ email           │◄──┐│ title           │◄──┐│ content         │
│ username        │   ││ content         │   ││ createdAt       │
│ password        │   ││ published       │   ││ updatedAt       │
│ name            │   ││ views           │   ││ authorId (FK)   │
│ avatar          │   ││ createdAt       │   ││ postId (FK)     │
│ bio             │   ││ updatedAt       │   │└─────────────────┘
│ role            │   ││ authorId (FK)   │   │
│ isActive        │   │└─────────────────┘   │
│ createdAt       │   └──────────────────────┘
│ updatedAt       │
└─────────────────┘
```

### 테이블 상세

#### Users 테이블
```sql
CREATE TABLE users (
  id          TEXT PRIMARY KEY,
  email       TEXT UNIQUE NOT NULL,
  username    TEXT UNIQUE NOT NULL,
  password    TEXT NOT NULL,
  name        TEXT,
  avatar      TEXT,
  bio         TEXT,
  role        "Role" DEFAULT 'USER',
  isActive    BOOLEAN DEFAULT true,
  createdAt   TIMESTAMP DEFAULT now(),
  updatedAt   TIMESTAMP
);
```

#### Posts 테이블
```sql
CREATE TABLE posts (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  content     TEXT,
  published   BOOLEAN DEFAULT false,
  views       INTEGER DEFAULT 0,
  createdAt   TIMESTAMP DEFAULT now(),
  updatedAt   TIMESTAMP,
  authorId    TEXT REFERENCES users(id) ON DELETE CASCADE
);
```

#### Comments 테이블
```sql
CREATE TABLE comments (
  id          TEXT PRIMARY KEY,
  content     TEXT NOT NULL,
  createdAt   TIMESTAMP DEFAULT now(),
  updatedAt   TIMESTAMP,
  authorId    TEXT REFERENCES users(id) ON DELETE CASCADE,
  postId      TEXT REFERENCES posts(id) ON DELETE CASCADE
);
```

## 🔐 인증 시스템 설계

### 인증 플로우

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Client    │    │   Server    │    │  Database   │
└─────────────┘    └─────────────┘    └─────────────┘
       │                  │                  │
       │ 1. 회원가입 요청  │                  │
       ├─────────────────►│                  │
       │                  │ 2. 비밀번호 해시 │
       │                  ├─────────────────►│
       │                  │ 3. 사용자 저장   │
       │                  ◄─────────────────┤
       │ 4. 성공 응답      │                  │
       ◄─────────────────┤                  │
       │                  │                  │
       │ 5. 로그인 요청    │                  │
       ├─────────────────►│                  │
       │                  │ 6. 사용자 조회   │
       │                  ├─────────────────►│
       │                  │ 7. 사용자 데이터 │
       │                  ◄─────────────────┤
       │                  │ 8. 비밀번호 검증 │
       │                  │ 9. JWT 토큰 생성 │
       │ 10. 토큰 + 쿠키   │                  │
       ◄─────────────────┤                  │
```

### JWT 토큰 구조

```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "userId": "user_id",
    "email": "user@example.com",
    "iat": 1234567890,
    "exp": 1234567890
  }
}
```

## 🛡 보안 설계

### 보안 레이어

1. **입력 검증**: Zod 스키마를 통한 데이터 유효성 검사
2. **인증**: JWT 토큰 기반 사용자 인증
3. **인가**: 리소스별 권한 검사
4. **암호화**: bcryptjs를 통한 비밀번호 해싱
5. **쿠키 보안**: HTTP-only, Secure, SameSite 설정

### 보안 미들웨어

```typescript
// middleware.ts 플로우
Request → Path Check → Token Validation → User Verification → Next()
```

## 📡 API 설계

### RESTful API 규칙

- **GET**: 데이터 조회
- **POST**: 데이터 생성
- **PUT**: 데이터 수정
- **DELETE**: 데이터 삭제

### API 응답 형식

#### 성공 응답
```json
{
  "data": {...},
  "message": "작업이 완료되었습니다.",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

#### 오류 응답
```json
{
  "error": "오류 메시지",
  "details": [...],
  "code": "ERROR_CODE"
}
```

## 🎨 UI/UX 설계

### 디자인 시스템

#### 색상 팔레트
- **Primary**: Blue (#3B82F6)
- **Secondary**: Gray (#6B7280)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

#### 타이포그래피
- **제목**: Inter 폰트, Bold
- **본문**: Inter 폰트, Regular
- **버튼**: Inter 폰트, Medium

#### 컴포넌트 계층
```
Layout
├── Header
│   ├── Logo
│   ├── Navigation
│   └── UserMenu
├── Sidebar
│   ├── MainNavigation
│   └── UserProfile
├── Main Content
│   ├── PageHeader
│   ├── Content Area
│   └── Actions
└── Footer
    ├── Links
    ├── Contact
    └── Copyright
```

## 🔄 상태 관리

### 클라이언트 상태
- **React State**: 컴포넌트 로컬 상태
- **useEffect**: 사이드 이펙트 처리
- **Custom Hooks**: 재사용 가능한 로직

### 서버 상태
- **API 호출**: fetch를 통한 서버 통신
- **쿠키**: 인증 토큰 저장
- **미들웨어**: 인증 상태 확인

## 🧪 테스트 전략

### 테스트 피라미드
```
          ┌─────────────┐
          │ E2E Tests   │ ← 브라우저 테스트
          ├─────────────┤
          │ Integration │ ← API 테스트
          │   Tests     │
          ├─────────────┤
          │   Unit      │ ← 함수/컴포넌트 테스트
          │   Tests     │
          └─────────────┘
```

### 테스트 도구
- **Jest**: 단위 테스트
- **React Testing Library**: 컴포넌트 테스트
- **Cypress**: E2E 테스트
- **Supertest**: API 테스트

## 🚀 배포 전략

### CI/CD 파이프라인

```
Code Push → GitHub Actions → Build → Test → Deploy
                ↓
          Environment Variables
                ↓
            Vercel/Docker
```

### 환경별 설정
- **Development**: 로컬 개발 환경
- **Staging**: 테스트 환경
- **Production**: 운영 환경

## 📈 성능 최적화

### 최적화 기법
1. **코드 분할**: Next.js 자동 코드 스플리팅
2. **이미지 최적화**: Next.js Image 컴포넌트
3. **데이터베이스**: 인덱싱 및 쿼리 최적화
4. **캐싱**: API 응답 캐시
5. **번들 최적화**: Tree shaking

### 모니터링
- **성능 메트릭**: Core Web Vitals
- **에러 추적**: 에러 로깅 시스템
- **사용자 분석**: 사용 패턴 추적

## 🔮 확장 계획

### 기능 확장
- SNS 로그인 (Google, GitHub)
- 실시간 알림 시스템
- 파일 업로드 기능
- 댓글 대댓글 시스템
- 게시글 좋아요/북마크

### 기술 확장
- Redis 캐싱
- Elasticsearch 검색
- WebSocket 실시간 통신
- CDN 이미지 서빙
- 마이크로서비스 아키텍처