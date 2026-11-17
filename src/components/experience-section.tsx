type ExperienceItem = {
  id: string;
  period: string;
  company: string;
  role: string;
  summary: string;
};

const experiences: ExperienceItem[] = [
  {
    id: "1",
    period: "2026-02 — Present",
    company: "한국금거래소디지털에셋",
    role: "Frontend Engineer",
    summary:
      "한국 금거래소 백오피스 리뉴얼과 플랫폼 운영·유지보수를 담당합니다. React 18 레거시를 Next.js App Router로 전환하고, 디자인 시스템·상태 관리·핵심 업무 플로우를 점진적으로 현대화하며 상용 서비스 무중단을 유지합니다.",
  },
  {
    id: "2",
    period: "2023-02 — 2025-07",
    company: "디코드잇",
    role: "Frontend Engineer",
    summary:
      "2년 6개월간 프론트엔드 리드로 음성인식(STT), B2B SaaS 대시보드, OCR 문서 분석 도구 등 도메인 제품을 설계·구현했습니다. 실시간 통신, 데이터 시각화, Canvas 기반 편집 인터랙션을 중심으로 웹 제품을 주도했습니다.",
  },
  {
    id: "3",
    period: "2021-10 — 2022-10",
    company: "이지비랩",
    role: "Frontend Engineer",
    summary:
      "1년 1개월간 두바이-중국 코인거래소 프론트엔드를 담당했습니다. 프리시드 환경에서 Next.js 초기 구조를 설계하고, TradingView 차트·거래 UI·KYC·실시간 환율 연동까지 단계별 마일스톤을 이끌었습니다.",
  },
  {
    id: "4",
    period: "2016-08 — 2021-02",
    company: "어퍼코리아",
    role: "Frontend Engineer",
    summary:
      "4년 7개월간 Java + jQuery ERP를 React / Next.js / GraphQL 구조로 전면 리팩토링했습니다. 회계·전표·차대변·다중 팝업 등 핵심 ERP 기능을 구축하고, 디자인 시스템·Monorepo·팀 빌딩을 통해 시리즈 A/B 투자 유치에 기여했습니다.",
  },
  {
    id: "5",
    period: "2013-02 — 2016-07",
    company: "블루웨이브",
    role: "Frontend ",
    summary:
      "3년 6개월간 NHN, 삼성전자, 하이네켄, 츄파춥스 등 대기업·공기업 파견 업무를 수행했습니다. 반응형 웹과 크로스브라우징 기반 퍼블리싱·UI 구현을 담당했습니다.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-6 lg:py-0">
      <div className="mb-8 flex items-center gap-3">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          02. Experience
        </p>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>

      <ol className="space-y-20">
        {experiences.map((item) => (
          <li key={item.id}>
            <article className="group grid gap-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
              <div className="font-mono text-xs leading-relaxed text-muted">
                <p className="text-term-green/80"># log</p>
                <time className="mt-1 block tracking-wide text-muted uppercase">
                  {item.period}
                </time>
              </div>

              <div className="min-w-0 space-y-3">
                <header className="space-y-1 font-mono">
                  <h3 className="flex flex-wrap items-baseline gap-x-2 text-[15px] font-semibold text-foreground transition-colors group-hover:text-term-cyan">
                    <span className="text-term-green" aria-hidden>
                      ➜
                    </span>
                    <span>{item.company}</span>
                  </h3>
                  <p className="text-xs text-muted">
                    <span className="text-term-muted">{"// "}</span>
                    {item.role}
                  </p>
                </header>

                <p className="text-[15px] leading-7 text-muted">
                  {item.summary}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
