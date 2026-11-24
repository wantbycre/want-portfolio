import { SkillBadge } from "@/components/skill-badge";

type ProjectItem = {
  id: string;
  thumb: string;
  title: string;
  summary: string;
  skills: string[];
};

const projects: ProjectItem[] = [
  {
    id: "1",
    thumb: "OMS",
    title: "금거래소 플랫폼 운영 및 유지보수",
    summary:
      "현재 한국 금거래소 백오피스 리뉴얼·운영 유지보수. React 18 레거시를 Next.js 15 App Router로 전환해 로딩 약 15% 단축, Public/dynamic slug 분리와 TS 전면 전환으로 타입 안정성을 확보했습니다. Kendo UI → Shadcn+Tailwind(도메인 3개·422파일), Redux → Zustand 이관, 주문·물류 플로우 점진 리팩토링, 실시간 시세 차트(Lightweight Charts)를 구현했습니다.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "REST API",
      "React Query",
      "Tailwind",
      "Shadcn",
      "Zustand",
      "Claude",
      "Cursor",
    ],
  },
  {
    id: "2",
    thumb: "STT",
    title: "셀바스 TTS 실시간 음성인식 시스템 리뉴얼",
    summary:
      "경찰청 / 김앤장 조서·상담 음성인식 시스템 (2024.12 — 2025.07). 실시간 STT 변환·문서 출력/저장 UI, MediaDevices 기반 음성 입력 아키텍처, 어절 단위 Lossless 통신과 refetch 복구로 데이터 유실을 보완했습니다. 레거시 CSS를 Tailwind 디자인 시스템으로 재정비했습니다.",
    skills: [
      "JavaScript",
      "jQuery",
      "Node.js",
      "Tailwind",
      "HTML/CSS",
      "MediaDevices API",
    ],
  },
  {
    id: "3",
    thumb: "SaaS",
    title: "세무법인 피플 — B2B 업무관리 / 고객 대시보드",
    summary:
      "세무법인 직원·거래처·급여·매입/매출·대리기장 통합 플랫폼 (2024.06 — 2024.12). 관리자 대시보드, 국세청 연동 매입/매출 시각화, 고객 셀프서비스 대시보드, 대리기장 도장 프로세스 화면·상태 구조를 설계·구현했습니다.",
    skills: ["Next.js", "TypeScript", "REST API", "Tailwind", "Jotai"],
  },
  {
    id: "4",
    thumb: "OCR",
    title: "현대중공업 OCR 추출 / 문서 분석 도구",
    summary:
      "PDF OCR 결과를 보정·분석·편집하는 화면 도구 (2023.02 — 2024.05). Next.js + Canvas 기반 업로드·분석·편집 UI, Crop/Rotation/Transform Hooks, OCR·PDF AI API 비동기 연동 플로우를 구축했습니다.",
    skills: [
      "Next.js",
      "TypeScript",
      "REST API",
      "Tailwind",
      "Canvas",
      "pdf.js",
    ],
  },
  {
    id: "5",
    thumb: "Trading View",
    title: "두바이-중국 코인거래소 플랫폼",
    summary:
      "프리시드 코인거래소 프론트엔드 (2021.10 — 2022.10). Next.js 초기 구조·마일스톤 설계, TradingView 차트와 주문·체결 UI, KYC 인증·보안 화면, 통장 거래 내역·실시간 환율 연동 UI를 구현했습니다.",
    skills: ["Next.js", "TypeScript", "REST API", "MobX", "Ant Design", "KYC"],
  },
  {
    id: "6",
    thumb: "ERP",
    title: "React / Next.js 기반 회계 ERP 시스템",
    summary:
      "Java + jQuery ERP를 React + Next.js + GraphQL로 전면 리팩토링 (2016.08 — 2021.02). 회계·전표·차대변·다중 팝업·대용량 테이블, Apollo+MobX 아키텍처, 디자인 시스템·Monorepo, Storybook/Sentry/i18n, 팀 빌딩 및 시리즈 A/B 투자 유치 데모를 수행했습니다.",
    skills: [
      "React",
      "Next.js",
      "GraphQL",
      "Apollo",
      "MobX",
      "Emotion",
      "Storybook",
      "Sentry",
      "i18n",
    ],
  },
  {
    id: "7",
    thumb: "UI",
    title: "NHN · 삼성전자 · 하이네켄 · 츄파춥스",
    summary:
      "대기업·공기업 파견 웹 퍼블리싱 및 UI 구현 (2013.02 — 2016.07). 반응형 웹과 크로스브라우징 기반 화면을 구축했습니다.",
    skills: ["HTML", "CSS", "jQuery", "JavaScript"],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-6 lg:py-0">
      <div className="mb-8 flex items-center gap-3">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          03. Projects
        </p>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>

      <ul className="space-y-20">
        {projects.map((project) => (
          <li key={project.id}>
            <article className="group grid items-start gap-5 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
              <div
                className="flex aspect-[5/1] md:aspect-[4/3] items-center justify-center text-center font-mono text-2xl font-bold tracking-wide text-foreground"
                aria-hidden
              >
                {project.thumb}
              </div>

              <div className="min-w-0 space-y-3">
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-muted">
                    {project.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 pt-1">
                  {project.skills.map((skill, index) => (
                    <SkillBadge key={skill} label={skill} index={index} />
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
