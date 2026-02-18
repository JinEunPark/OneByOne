# OnebyVue

`/Users/bagjin-eun/dev/One/OneByOne` 기준으로 기능 갭을 분석해 현재 프로젝트에 누락 기능을 반영한 Vue 프로젝트입니다.

## 포함된 기능

- 라우트 메타 기반 레이아웃 분기 (`default` / `plain`)
- 인증 전역 상태 스토어 (`useAuthStore`)
- API 클라이언트 + mock fallback (`src/composables/apiClient.ts`)
- 데이터 정규화/조회 컴포저블 (`src/composables/useApi.ts`)
- 디자인 상세 이미지 갤러리(이전/다음/썸네일)
- Discover 모바일 필터 토글
- 기업 사용자용 브리프 가이드/문의 모달
- 메시지 목록/상세 분리 라우트
- 디자이너/기업 대시보드 탭 UI
- 이미지 로드 실패 폴백 컴포넌트

## 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## API 전환

- 기본: 로컬 mock fallback 사용
- `VITE_API_BASE_URL`를 설정하면 실제 API를 우선 호출하고, 실패 시 mock으로 폴백
