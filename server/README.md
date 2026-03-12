# COZY 서버

커피 주문 앱 백엔드 (Node.js + Express)

## 요구사항

- Node.js
- PostgreSQL
- Java (Gradle 실행용)

## PostgreSQL 연결 설정

`.env.example`을 `.env`로 복사 후 설정:

```bash
cp .env.example .env
# .env 파일에서 PGHOST, PGUSER, PGPASSWORD 등 수정
```

## Gradle 명령어 (프로젝트 루트에서)

```bash
# 패키지 설치
./gradlew npmInstall

# 테스트 실행 (DB 연결 확인)
./gradlew npm_run_test

# 서버 실행 (server 폴더에서)
cd server && npm run dev
```

## npm 스크립트 (server 폴더에서)

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 (파일 변경 시 자동 재시작) |
| `npm start` | 프로덕션 실행 |
| `npm test` | DB 연결 테스트 |

- 서버: http://localhost:3000
- 헬스 체크: GET /api/health
