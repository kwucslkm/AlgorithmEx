# 프로젝트 세팅 매뉴얼

## 📋 목차

1. [개발 환경 요구사항](#개발-환경-요구사항)
2. [초기 설정](#초기-설정)
3. [데이터베이스 설정](#데이터베이스-설정)
4. [환경 변수 설정](#환경-변수-설정)
5. [개발 서버 실행](#개발-서버-실행)
6. [프로덕션 배포](#프로덕션-배포)
7. [문제 해결](#문제-해결)

## 🔧 개발 환경 요구사항

### 필수 소프트웨어

| 소프트웨어 | 버전 | 설치 링크 |
|-----------|------|-----------|
| Node.js | 18.0+ | [다운로드](https://nodejs.org/) |
| npm | 9.0+ | Node.js와 함께 설치됨 |
| Docker | 20.0+ | [다운로드](https://www.docker.com/) |
| Docker Compose | 2.0+ | Docker Desktop에 포함 |
| Git | 2.0+ | [다운로드](https://git-scm.com/) |

### 권장 개발 도구

- **Code Editor**: VS Code + 확장 프로그램
  - TypeScript and JavaScript Language Features
  - Tailwind CSS IntelliSense
  - Prisma
  - ESLint
- **Database Client**: DBeaver, pgAdmin, 또는 Prisma Studio
- **API Client**: Postman, Insomnia, 또는 VS Code REST Client

## 🚀 초기 설정

### 1. 프로젝트 클론

```bash
# 저장소 클론
git clone <your-repository-url>
cd member-board

# 브랜치 확인
git branch -a
```

### 2. 의존성 설치

```bash
# npm 캐시 정리 (선택사항)
npm cache clean --force

# 의존성 설치
npm install

# 설치 확인
npm list --depth=0
```

### 3. 프로젝트 구조 확인

```bash
# 주요 파일 및 폴더 확인
ls -la
tree -I node_modules  # tree 명령어가 있는 경우
```

## 🗄 데이터베이스 설정

### 1. Docker Compose로 PostgreSQL 실행

```bash
# Docker 서비스 상태 확인
docker --version
docker-compose --version

# PostgreSQL 컨테이너 실행
docker-compose up -d

# 컨테이너 상태 확인
docker ps
docker logs member-board-postgres
```

### 2. 데이터베이스 연결 확인

```bash
# PostgreSQL 컨테이너에 직접 접속
docker exec -it member-board-postgres psql -U admin -d member_board

# SQL 명령어로 연결 테스트
\dt  # 테이블 목록 확인
\q   # 종료
```

### 3. Prisma 설정

```bash
# Prisma 클라이언트 생성
npm run db:generate

# 데이터베이스 스키마 동기화
npm run db:push

# Prisma Studio 실행 (선택사항)
npm run db:studio
```

## 🔐 환경 변수 설정

### 1. 환경 변수 파일 생성

```bash
# .env.local 파일 생성
cp .env.example .env.local  # 예시 파일이 있는 경우
# 또는 직접 생성
touch .env.local
```

### 2. 필수 환경 변수 설정

`.env.local` 파일에 다음 내용을 추가하세요:

```env
# Database Configuration
DATABASE_URL="postgresql://admin:password123@localhost:5432/member_board?schema=public"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-here-change-this-in-production"

# Application Environment
NODE_ENV="development"
```

### 3. 환경 변수 검증

```bash
# 환경 변수 확인
echo $DATABASE_URL  # Unix/Linux/macOS
echo %DATABASE_URL% # Windows

# Node.js에서 환경 변수 확인
node -e "console.log(process.env.DATABASE_URL)"
```

## 🏃‍♂️ 개발 서버 실행

### 1. 개발 서버 시작

```bash
# 개발 서버 실행
npm run dev

# 또는 포트 지정
PORT=3001 npm run dev
```

### 2. 브라우저에서 확인

- 메인 페이지: [http://localhost:3000](http://localhost:3000)
- API Health Check: [http://localhost:3000/api/auth/me](http://localhost:3000/api/auth/me)

### 3. 개발 도구 실행

```bash
# 새 터미널에서 Prisma Studio 실행
npm run db:studio
# Prisma Studio: http://localhost:5555

# 린팅 체크
npm run lint

# 타입스크립트 체크
npx tsc --noEmit
```

## 📋 기본 데이터 생성

### 1. 시드 데이터 실행 (선택사항)

```bash
# 시드 파일 생성 (필요한 경우)
touch prisma/seed.ts

# 시드 데이터 실행
npm run db:seed
```

### 2. 테스트 계정 생성

브라우저에서 다음과 같이 테스트 계정을 생성하세요:

1. [http://localhost:3000/auth/register](http://localhost:3000/auth/register) 접속
2. 테스트 계정 정보 입력:
   - 이메일: `admin@example.com`
   - 사용자명: `admin`
   - 이름: `관리자`
   - 비밀번호: `password123`

## 🔍 기능 테스트

### 1. 인증 시스템 테스트

```bash
# 회원가입 API 테스트
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "name": "테스트 사용자",
    "password": "password123"
  }'

# 로그인 API 테스트
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. 게시판 시스템 테스트

1. 로그인 후 글쓰기 페이지 접속
2. 테스트 게시글 작성
3. 게시글 목록에서 확인
4. 게시글 상세 페이지 접속

### 3. 회원 관리 테스트

1. 로그인 후 회원 목록 페이지 접속
2. 회원 상세 정보 확인
3. 프로필 수정 테스트

## 🚀 프로덕션 배포

### 1. Vercel 배포

```bash
# Vercel CLI 설치
npm install -g vercel

# 프로젝트 빌드 테스트
npm run build

# Vercel 배포
vercel

# 환경 변수 설정
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL
```

### 2. Docker 배포

```bash
# Dockerfile 생성 (루트 디렉토리에)
cat > Dockerfile << EOF
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
EOF

# Docker 이미지 빌드
docker build -t member-board .

# 컨테이너 실행
docker run -p 3000:3000 \
  -e DATABASE_URL="your-production-db-url" \
  -e NEXTAUTH_SECRET="your-production-secret" \
  -e NEXTAUTH_URL="your-production-url" \
  member-board
```

### 3. 데이터베이스 프로덕션 설정

#### Supabase 사용시

1. [Supabase](https://supabase.com/) 계정 생성
2. 새 프로젝트 생성
3. Database 섹션에서 연결 정보 확인
4. `.env.local` 파일의 `DATABASE_URL` 업데이트

```env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
```

#### PlanetScale 사용시

1. [PlanetScale](https://planetscale.com/) 계정 생성
2. 새 데이터베이스 생성
3. 연결 문자열 복사
4. `.env.local` 파일 업데이트

## ❗ 문제 해결

### 자주 발생하는 문제들

#### 1. 포트 충돌 오류

```bash
# 포트 사용 확인
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# 프로세스 종료
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# 다른 포트로 실행
PORT=3001 npm run dev
```

#### 2. Docker 컨테이너 문제

```bash
# 컨테이너 상태 확인
docker ps -a

# 컨테이너 재시작
docker-compose restart

# 컨테이너 로그 확인
docker logs member-board-postgres

# 컨테이너 완전 재생성
docker-compose down
docker-compose up -d --force-recreate
```

#### 3. 데이터베이스 연결 문제

```bash
# 데이터베이스 연결 테스트
npm run db:generate
npm run db:push

# Prisma 클라이언트 재생성
rm -rf node_modules/.prisma
npm run db:generate

# 캐시 정리
rm -rf .next
npm run build
```

#### 4. 환경 변수 문제

```bash
# 환경 변수 파일 확인
cat .env.local

# 환경 변수 로드 확인
node -e "
require('dotenv').config({ path: '.env.local' });
console.log('DATABASE_URL:', process.env.DATABASE_URL);
console.log('NEXTAUTH_SECRET:', process.env.NEXTAUTH_SECRET);
"
```

#### 5. 의존성 문제

```bash
# 의존성 재설치
rm -rf node_modules package-lock.json
npm install

# Node.js 버전 확인
node --version
npm --version

# 특정 패키지 재설치
npm uninstall @prisma/client
npm install @prisma/client
```

#### 6. 빌드 오류

```bash
# 타입 오류 확인
npx tsc --noEmit

# 린트 오류 확인
npm run lint

# 캐시 정리 후 빌드
rm -rf .next
npm run build
```

## 🔧 개발 팁

### 1. 유용한 스크립트

```json
{
  "scripts": {
    "dev:debug": "NODE_OPTIONS='--inspect' npm run dev",
    "db:reset": "npx prisma migrate reset",
    "db:studio": "npx prisma studio",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

### 2. VS Code 설정

`.vscode/settings.json`:
```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "emmet.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  }
}
```

### 3. Git Hooks 설정

```bash
# Husky 설치 (선택사항)
npm install --save-dev husky
npx husky install

# Pre-commit hook 설정
npx husky add .husky/pre-commit "npm run lint && npm run type-check"
```

## 📞 지원 및 문의

### 공식 문서
- [Next.js 문서](https://nextjs.org/docs)
- [Prisma 문서](https://www.prisma.io/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)

### 커뮤니티
- [GitHub Issues](링크 추가)
- [Discord 채널](링크 추가)

### 연락처
- 이메일: [your-email@example.com]
- 개발자: [Your Name]

---

이 매뉴얼을 따라하시면 개발 환경을 성공적으로 구축하실 수 있습니다. 문제가 발생하시면 위의 문제 해결 섹션을 참고하시거나 이슈를 등록해 주세요.