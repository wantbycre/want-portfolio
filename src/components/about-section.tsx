const paragraphs = [
  <>
    안녕하세요. 프론트엔드 개발자 원상연입니다.
    <br />
    저는 화면의 규칙을 정하고 무언가를 만드는 것을 좋아합니다.{" "}
    <em className="not-italic text-foreground">
      접근성이 뛰어나고 픽셀 단위까지 완벽한 사용자 인터페이스
    </em>
    를 제작하는 데 전문성을 갖춘 프론트엔드 엔지니어입니다. 첫 구성과 설계를
    생각하는 작업을 좋아하고 기존 레거시를 최신화하는 작업도 좋아합니다. 기획과
    디자인 그리고 엔지니어링이 만나는 지점, 최종 사용자 경험과 깔끔하고 확장
    가능한 코드가 작성되어 안전한 도메인을 가진 하나의 웹사이트가 되는 과정을
    즐기고 완성합니다.
  </>,
  <>
    취미로는 크로스핏, 하이록스를 병행하며 운동으로 시간을 보내거나 최신 AI
    Skill를 찾아다니면서 프로젝트에 차곡차곡 저장을 합니다.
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
