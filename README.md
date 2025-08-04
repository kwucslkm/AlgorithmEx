# 회원제 게시판

Next.js, Prisma, PostgreSQL을 사용하여 구축된 현대적인 회원제 게시판 시스템입니다.

## 🚀 주요 기능

### 인증 시스템
- 회원가입 (이메일, 사용자명, 비밀번호 암호화)
- 로그인/로그아웃 (JWT 토큰 기반)
- 비밀번호 암호화 (bcryptjs)
- 인증 미들웨어를 통한 보호된 경로

### 회원 관리
- 회원 목록 조회 (로그인 상태에서만 접근)
- 회원 상세 정보 조회
- 회원 정보 수정
- 회원 탈퇴 (소프트 삭제)

### 게시판 시스템
- 게시글 작성, 수정, 삭제
- 게시글 목록 조회 (페이지네이션)
- 게시글 상세 조회 (조회수 증가)
- 댓글 시스템
- 검색 기능

### UI/UX
- 반응형 디자인 (Tailwind CSS)
- 현대적인 레이아웃 (Header, Sidebar, Footer)
- 모바일 친화적 인터페이스

## 🛠 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (jose)
- **Validation**: Zod
- **Form**: React Hook Form
- **Icons**: Lucide React
- **Containerization**: Docker

## 📋 사전 요구사항

- Node.js 18+ 
- Docker & Docker Compose
- Git

## 🚀 설치 및 실행

### 1. 저장소 클론
```bash
git clone <repository-url>
cd member-board
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Database
DATABASE_URL="postgresql://admin:password123@localhost:5432/member_board?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-here"

# App
NODE_ENV="development"
```

### 4. Docker로 PostgreSQL 실행
```bash
docker-compose up -d
```

### 5. 데이터베이스 마이그레이션
```bash
npm run db:generate
npm run db:push
```

### 6. 개발 서버 실행
```bash
npm run dev
```

애플리케이션이 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API 라우트
│   │   ├── auth/          # 인증 관련 API
│   │   ├── users/         # 사용자 관련 API
│   │   └── posts/         # 게시글 관련 API
│   ├── auth/              # 인증 페이지
│   ├── posts/             # 게시판 페이지
│   ├── users/             # 사용자 페이지
│   ├── globals.css        # 글로벌 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 홈 페이지
├── components/            # React 컴포넌트
│   ├── layout/           # 레이아웃 컴포넌트
│   └── ui/               # UI 컴포넌트
├── lib/                  # 유틸리티 라이브러리
│   ├── auth.ts           # 인증 관련 함수
│   ├── prisma.ts         # Prisma 클라이언트
│   ├── utils.ts          # 공통 유틸리티
│   └── validations.ts    # Zod 스키마
└── middleware.ts         # Next.js 미들웨어

prisma/
├── schema.prisma         # 데이터베이스 스키마
└── seed.ts              # 시드 데이터

docker-compose.yml        # Docker 설정
```

## 📚 API 엔드포인트

### 인증
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `POST /api/auth/logout` - 로그아웃
- `GET /api/auth/me` - 현재 사용자 정보

### 사용자
- `GET /api/users` - 사용자 목록 조회
- `GET /api/users/[id]` - 사용자 상세 조회
- `PUT /api/users/[id]` - 사용자 정보 수정
- `DELETE /api/users/[id]` - 사용자 삭제

### 게시글
- `GET /api/posts` - 게시글 목록 조회
- `POST /api/posts` - 게시글 작성
- `GET /api/posts/[id]` - 게시글 상세 조회
- `PUT /api/posts/[id]` - 게시글 수정
- `DELETE /api/posts/[id]` - 게시글 삭제

## 🔐 보안 기능

- 비밀번호 암호화 (bcryptjs, salt rounds: 12)
- JWT 토큰 기반 인증
- HTTP-only 쿠키를 통한 토큰 저장
- 인증 미들웨어를 통한 보호된 라우트
- 입력 데이터 유효성 검사 (Zod)
- CSRF 보호

## 🚀 배포

### Vercel 배포
1. Vercel에 프로젝트 연결
2. 환경 변수 설정
3. PostgreSQL 데이터베이스 설정 (Supabase, PlanetScale 등)
4. 배포

### Docker 배포
```bash
# 프로덕션 빌드
docker build -t member-board .

# 컨테이너 실행
docker run -p 3000:3000 member-board
```

## 🧪 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린팅
npm run lint

# Prisma 관련
npm run db:generate    # Prisma 클라이언트 생성
npm run db:push        # 스키마를 데이터베이스에 푸시
npm run db:migrate     # 마이그레이션 생성 및 실행
npm run db:studio      # Prisma Studio 실행
npm run db:seed        # 시드 데이터 실행
```

## 🤝 기여하기

1. 프로젝트를 포크합니다
2. 기능 브랜치를 생성합니다 (`git checkout -b feature/new-feature`)
3. 변경사항을 커밋합니다 (`git commit -am 'Add new feature'`)
4. 브랜치에 푸시합니다 (`git push origin feature/new-feature`)
5. Pull Request를 생성합니다

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🆘 문제 해결

### 자주 발생하는 문제

**1. Docker 컨테이너가 시작되지 않는 경우**
```bash
# Docker 재시작
docker-compose down
docker-compose up -d
```

**2. 데이터베이스 연결 오류**
- `.env.local` 파일의 DATABASE_URL 확인
- PostgreSQL 컨테이너 상태 확인: `docker ps`

**3. Prisma 관련 오류**
```bash
# Prisma 클라이언트 재생성
npm run db:generate
npm run db:push
```

## 📞 지원

문제가 발생하거나 질문이 있으시면 이슈를 생성해 주세요.

---

**개발자**: [Your Name]  
**이메일**: [your.email@example.com]  
**버전**: 1.0.0