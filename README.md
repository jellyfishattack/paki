# 파키 (paki) — 모바일 사육 다이어리

도마뱀 같은 특수 반려동물의 **급여 / 탈피**를 한 손 터치로 기록하는 Next.js 모바일 웹앱.

> 현재는 LocalStorage 기반 프론트엔드 프로토타입입니다. 모든 기록은 사용자 기기에만 저장돼요.

## 빠른 시작

준비물: **Node.js 18.17 이상**

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속 → Chrome DevTools 의 **디바이스 툴바** (`⌘+Shift+M`) 에서 `iPhone 14 Pro` 선택하면 실제 모바일 레이아웃을 볼 수 있어요.

## 폴더 구조

```
app/
  layout.tsx          모바일 컨테이너, 메타/뷰포트
  page.tsx            메인 화면 — 도마뱀 목록 + 액션 버튼
  globals.css         Tailwind 진입점
components/
  LizardCard.tsx      카드 + 급여/탈피 버튼
  Toast.tsx           기록 성공 피드백
lib/
  types.ts            도마뱀/로그 타입 정의
  storage.ts          LocalStorage 영속화 + 시드 데이터
  format.ts           한국어 상대 시간 포매터 ("3분 전")
tailwind.config.ts    디자인 토큰 (색상, 폰트)
```

## 디자인 토큰

색상과 폰트는 **`tailwind.config.ts` 한 파일**에서 관리합니다. 톤을 바꾸고 싶으면 여기만 수정하면 앱 전체에 반영돼요.

| 토큰 그룹 | 용도 | 사용 예 |
| --- | --- | --- |
| `moss-50 / 100 / 200 / 400 / 500 / 600 / 700` | 자연스러운 그린, 메인 CTA | `bg-moss-600 text-white` |
| `sand-50 / 100 / 200` | 따뜻한 베이지, 페이지 배경/보조 | `bg-sand-50` |
| `amber-*`, `stone-*` (Tailwind 기본 팔레트) | 카드 액센트, 텍스트, 보더 | `text-stone-800` |

**폰트 스택**: `Pretendard` → `Apple SD Gothic Neo` → `Noto Sans KR` → 시스템 폰트 폴백 (한국어 우선).

**카드 액센트**: `lib/storage.ts` 의 각 도마뱀 `accent` 필드 (`moss | sand | amber | stone`) 가 카드 상단 아바타 그라데이션과 칩 배경을 결정합니다.

## 데이터 모델

```ts
type Lizard = {
  id: string;
  name: string;            // 표시 이름 (예: "레오")
  species: string;         // 종 (예: "레오파드 게코")
  accent: "moss" | "sand" | "amber" | "stone";
  feedings: string[];      // ISO 타임스탬프 배열
  sheddings: string[];     // ISO 타임스탬프 배열
};
```

- LocalStorage 키: `paki:lizards:v1`
- 시드 데이터: `lib/storage.ts` 의 `seedLizards`. 새 종을 추가하려면 이 배열만 수정하면 됩니다.
- 백엔드/계정 연동은 추후 작업.

## 작업 흐름

1. `main` 에서 분기한 feature 브랜치에서 작업 (`git checkout -b feat/...`)
2. 변경 사항을 푸시하고 PR 생성 → Vercel 이 자동으로 **미리보기 URL** 을 댓글로 달아줘요
3. 리뷰 후 머지하면 `main` → 프로덕션 자동 배포

## 스택

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS 3
