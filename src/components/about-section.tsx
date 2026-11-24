const paragraphs = [
  <>
    안녕하세요. 프론트엔드 개발자 원상연입니다.
    <br />
    화면의 규칙을 정하고, 처음부터 구조를 설계하거나 오래된 코드를 새 구조로
    바꾸는 일을 좋아합니다.
    <br />
    기획과 디자인, 엔지니어링이 만나는 지점에서 사용자가 실제로 쓰는 경험과 오래
    유지되는 코드를 함께 만듭니다.
    <br />
    일할 때는 문제를 먼저 정의하고, AI 에이전트에 맡길 일과 직접 판단할 일을
    나눕니다.
    <br />
    결과물은 반드시 직접 검증하고 책임지며, 그 방식을 팀의 표준 워크플로우로
    만드는 데 관심이 많습니다.
    <br />
    쉬는 시간에는 크로스핏과 하이록스를 하고, <br />
    새로 나온 AI 도구와 스킬을 직접 써 본 뒤 쓸 만한 것을 프로젝트에 적용합니다.
  </>,
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-6 lg:py-0">
      <div className="mb-6 flex items-center gap-3">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          01. About
        </p>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>

      <div className="space-y-5 text-[16px] md:text-[15px] md:leading-6.5 text-muted sm:text-base sm:leading-8">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
