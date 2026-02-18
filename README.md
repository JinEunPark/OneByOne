# OnebyVue Migration

React 기반 `Responsive Web MVP UI Design` 코드를 Vue 3로 마이그레이션한 프로젝트입니다.

## 실행

```bash
npm install
npm run dev
```

## Mock API / Real API 전환

API 레이어는 `src/services/api`에 분리되어 있습니다.

- `mock` 구현: `src/services/api/mockApi.ts`
- `real` 구현: `src/services/api/realApi.ts`
- 선택 엔트리: `src/services/api/index.ts`

기본값은 `mock`입니다.

`.env`에 아래를 설정하면 실제 API 클라이언트로 전환됩니다.

```bash
VITE_API_SOURCE=real
VITE_API_BASE_URL=https://your-api.example.com
```

## 마이그레이션된 라우트

- `/`
- `/signup`
- `/login`
- `/discover`
- `/design/:id`
- `/designer/:id`
- `/dashboard`
- `/messages`
- `/messages/:threadId`
- `/for-designers`
- `/for-companies`
