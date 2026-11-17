# Plan — Frontend Portfolio (원상연)

> 참조: `.cursor/rules/side-project-brief.mdc`  
> 레퍼런스 UI: [brittanychiang.com](https://brittanychiang.com/)  
> _작성: 2026-11-17 · 범위: 세팅 완료 후 레이아웃 → 콘텐츠 순_

---

## 1. 한 줄 정의

**AI 시대에 12년차 프론트엔드 엔지니어의 엣지를 다시 보여주는, 부가기능 없는 1페이지 포트폴리오.**

포지셔닝 카피:

- 내부 동기: "AI 시대의 시장에서 인기없는 프론트엔드 개발자의 몸부림"
- 외부 카피: **"12 Years of Frontend Engineering. Rebuilding My Edge in the AI Era."**

목표: 이력서에 올릴 수 있는 실 가능한 사이드 프로젝트 한 줄.

---

## 2. 오디언스별 읽기 경로

| 독자      | 기대 행동          | 페이지에서 담당하는 구간                |
| --------- | ------------------ | --------------------------------------- |
| HR        | 빠르게 스캔        | 좌측 이름/역할 + About 요약             |
| 개발자    | 깊게 살펴봄        | personal history(경력·스킬), Projects   |
| AI 관심자 | 질문·대화 (후순위) | 지금은 구조만; 챗/에이전트는 Phase 이후 |

MVP는 Brittany Chiang 스타일: **소개 · 경력/스킬 · 프로젝트**만. 부가기능(블로그, CMS, 인증 등) 없음.

---

## 3. 기술 스택 (확정)

| 영역       | 선택                              | 비고              |
| ---------- | --------------------------------- | ----------------- |
| 프레임워크 | Next.js (App Router) + TypeScript | 세팅 완료         |
| 스타일     | Tailwind CSS                      | 세팅 완료         |
| 마크업     | HTML/CSS (utility-first)          | 커스텀 CSS 최소화 |
| 배포       | (미정) Vercel 후보                | 구현 후           |

스택 확장(애니메이션 라이브러리, MDX, AI 채팅 등)은 **레이아웃·콘텐츠 고착 후** 검토.

---

## 4. 정보 구조 / 레이아웃

단일 라우트 `/` 기준. Brittany Chiang 패턴: **좌 fixed / 우 scroll**.

### Desktop (≥ 약 1024px)

- 콘텐츠 폭 **1184px**, 가운데 정렬
- **좌측 고정**: 이름, 역할, 한 줄 카피, 앵커 메뉴, 하단 Git 링크
- **우측 스크롤**: About → personal history → Projects

### Mobile

- 폭 100%
- 순서: 좌측 블록(이름·메뉴) 전체 → 우측 블록(소개·경력·프로젝트) 세로 나열

### 섹션 ID (앵커)

| 메뉴 라벨        | 앵커          | 우측 대응            |
| ---------------- | ------------- | -------------------- |
| About            | `#about`      | 자기소개             |
| Experience       | `#experience` | 회사 이력 6건 + 스킬 배지 |
| Projects         | `#projects`   | 썸네일 + 설명        |

---

## 5. 화면 콘텐츠 스펙 (상세 2차)

### 좌측

| 위치     | 내용 | 비고 |
| -------- | ---- | ---- |
| h1 타이틀 | WonSangyeon | 영문 |
| h2 역할 | Frontend Engineer | 영문 |
| h3 카피 | 도메인 지식과 AI를 곁에 두고, 접근 가능하고 정확한 웹을 만듭니다. | 한글 (후보 4 확정) |
| 메뉴     | About / Experience / Projects | ✅ |
| 하단     | GitHub 아이콘 → https://github.com/wantbycre · Gmail 아이콘 → mailto:wantbycre@gmail.com | ✅ |

### 우측

| 구간             | 내용                          | MVP 데이터              |
| ---------------- | ----------------------------- | ----------------------- |
| About            | Brittany식 프로즈 (01. About + 단락) | 카피 초안 반영. 2·3단락 Brittany 잔여 가능 |
| Experience       | 로그 날짜·➜ 회사·역할·요약 (스킬 없음) | UI 6개 placeholder ✅ |
| Projects         | 좌: 도메인 텍스트 강조 / 우: 타이틀·설명·스킬 배지 | UI placeholder ✅ |

시각 톤: **우측 웜 스톤 배경** + **좌측 iTerm2/터미널 셸** (다크 크롬, 모노스페이스, 프롬프트 UI). Claude식 갈색 패널은 사용하지 않음.

---

## 6. 구현 원칙

1. **영역 먼저, 아이덴티티 나중** — 그리드/스티키/앵커만 잡고, 타이포·컬러·모션은 이후에 입힌다.
2. **부가기능 금지 (MVP)** — 소개·경력·프로젝트 외 기능 추가하지 않는다.
3. **레퍼런스 우선** — 레이아웃·밀도·호버 인터랙션은 brittanychiang.com을 기준으로 맞춘다.
4. **콘텐츠는 상수/로컬 데이터** — CMS·DB 없이 `src/data` 등 정적 모듈로 시작.

---

## 7. 로드맵

| Phase | 목표               | 산출물                                        | 상태 |
| ----- | ------------------ | --------------------------------------------- | ---- |
| 0     | 프로젝트 세팅      | Next.js + TS + Tailwind                       | ✅   |
| 0b    | 에이전트 규칙·플랜 | `.cursor/rules`, `docs/plan.md`               | ✅   |
| 1     | 레이아웃 골격      | 1184px 셸, 좌 fixed / 우 scroll, 모바일 스택 | ✅   |
| 2     | 좌측 셸            | 이름·역할·카피·메뉴·Git 링크                  | ✅   |
| 3     | 우측 콘텐츠        | About / Experience 5 / Projects 7             | ✅   |
| 4     | 스크롤·앵커        | 메뉴 ↔ 섹션 동기화, 활성 메뉴 표시            | ⬜   |
| 5     | 아이덴티티         | 다크 톤, 타이포, 스페이싱, 호버               | ⬜   |
| 6     | 실콘텐츠           | 소개문·실제 경력·프로젝트·Git URL             | ⬜   |
| 7     | 폴리시·배포        | a11y, 메타, OG, 배포                          | ⬜   |

---

## 8. Phase 1 작업 분해 (다음 실행 단위)

영역만 잡는 단계. 시각 완성도는 낮아도 됨.

1. `src/app/page.tsx`를 포트폴리오 셸로 교체 (기본 템플릿 제거)
2. `max-w-[1184px] mx-auto` 컨테이너 + 2컬럼 그리드
3. `aside`(fixed) / `main`(scroll sections) 분리
4. 모바일: `flex-col`로 aside → main 순서
5. 섹션 래퍼에 `#about`, `#experience`, `#projects` id만 부여
6. 다크 배경용 최소 토큰만 `globals.css`에 준비 (본격 테마는 Phase 5)

---

## 9. 열린 결정 (콘텐츠 확정 전)

- GitHub / Gmail: https://github.com/wantbycre , mailto:wantbycre@gmail.com ✅
- About 최종 카피 (10~15줄)
- personal history 4건의 실제 회사·역할·스킬
- Projects 목록·썸네일 소스
- 영문/한글 비중: 이름·역할 영문, h3 카피 한글 확정. 메뉴·본문 비중은 추후

---

## 10. 비범위 (지금은 하지 않음)

- AI 채팅 / Q&A 위젯
- CMS, 블로그, i18n 라우팅
- 인증, 분석 대시보드, 디자인 시스템 패키지화
- Brittany Chiang 클론 수준의 픽셀 복제 (영감만, 카피 아님)
