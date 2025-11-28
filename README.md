# ECI My247 Front

React 19 + Vite 6 + TypeScript 프로젝트 with Feature-Sliced Design Architecture

## 🛠️ 기술 스택

### Core
- **Runtime**: Node.js 22.x LTS
- **Package Manager**: pnpm
- **Framework**: React 19
- **Build Tool**: Vite 6
- **Language**: TypeScript 5.6.3 (ES2022, Private Fields)

### Routing & State Management
- **Routing**: React Router 7.0.0
- **Server State**: TanStack Query 5.56.2
- **Client State**: Zustand
- **Form Management**: react-hook-form + zod

### UI & Styling
- **UI Libraries**: 
  - Toast UI Chart
  - Toast UI Grid
  - Toast UI App Loader
- **Styling**: TailwindCSS
- **Component Dev**: Storybook

### Development Tools
- **Code Quality**: ESLint, Prettier
- **Git Hooks**: Husky, lint-staged
- **Testing**: Vitest, React Testing Library
- **API Mocking**: MSW

### HTTP & Utilities
- **HTTP Client**: Axios (custom wrapper)
- **Date/Time**: Day.js

## 📁 프로젝트 구조 (Feature-Sliced Design)

```
src/
├── app/                 # 앱 초기화, 전역 설정
│   ├── providers/       # 글로벌 프로바이더
│   └── styles/          # 전역 스타일
├── pages/               # 페이지 컴포넌트
├── widgets/             # 독립적인 UI 위젯
├── features/            # 비즈니스 기능
├── entities/            # 비즈니스 엔티티
└── shared/              # 공유 리소스
    ├── api/             # API 클라이언트
    ├── config/          # 설정 파일
    ├── lib/             # 라이브러리 래퍼
    ├── ui/              # 공통 UI 컴포넌트
    └── types/           # 공통 타입 정의
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
pnpm install
```

### 2. 개발 서버 실행

```bash
pnpm dev
```

### 3. 빌드

```bash
pnpm build
```

## 📜 스크립트

```bash
pnpm dev                # 개발 서버 시작
pnpm build              # 프로덕션 빌드
pnpm preview            # 빌드 결과 미리보기
pnpm lint               # 린트 검사
pnpm lint:fix           # 린트 자동 수정
pnpm format             # 코드 포매팅
pnpm test               # 테스트 실행
pnpm test:ui            # 테스트 UI 실행
pnpm test:coverage      # 테스트 커버리지
pnpm storybook          # Storybook 실행
pnpm build-storybook    # Storybook 빌드
```

## ⚙️ 환경 변수

`.env` 파일을 생성하여 환경 변수를 설정하세요:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## 🧪 테스트

```bash
# 테스트 실행
pnpm test

# Watch 모드
pnpm test --watch

# 커버리지
pnpm test:coverage
```

## 📖 Storybook

```bash
# Storybook 개발 서버
pnpm storybook

# Storybook 빌드
pnpm build-storybook
```

## 🎨 코드 스타일

- ESLint를 사용한 코드 품질 관리
- Prettier를 사용한 코드 포매팅
- Husky를 통한 pre-commit hook
- lint-staged로 변경된 파일만 검사

## 📝 라이선스

Private
