import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.28-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0Z" />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M20 18h-2V9.25L12 13 6 9.25V18H4V6h1.2L12 10.25 18.8 6H20m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="currentColor"
      aria-hidden
    >
      <path d="M15.5 1h-7A2.5 2.5 0 0 0 6 3.5v17A2.5 2.5 0 0 0 8.5 23h7a2.5 2.5 0 0 0 2.5-2.5v-17A2.5 2.5 0 0 0 15.5 1Zm-3.5 21a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm4-4.25H8V4.75h8v13Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen px-6 py-12 md:px-12 md:py-0">
      <div className="mx-auto flex min-h-screen w-full max-w-[1184px] flex-col lg:flex-row lg:gap-16">
        {/* Desktop spacer — keeps main clear of the fixed aside */}
        <div className="hidden w-[420px] shrink-0 lg:block" aria-hidden />

        {/* Left — terminal shell (fixed on desktop) */}
        <aside className="flex w-full flex-col overflow-hidden rounded-lg border border-term-border bg-term font-mono text-term-foreground shadow-[var(--term-shadow)] transition-colors lg:fixed lg:top-24 lg:left-[max(3rem,calc(50%-592px))] lg:h-[calc(100vh-12rem)] lg:w-[420px]">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-term-border bg-term-chrome px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden />
            <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden />
            <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden />
            <p className="ml-2 flex-1 truncate text-center text-[11px] text-term-muted">
              sangyeon@portfolio — zsh
            </p>
          </div>

          {/* Terminal body */}
          <div className="flex flex-1 flex-col justify-between p-4 text-[13px] leading-relaxed">
            <div className="space-y-5">
              <div className="space-y-1">
                <p className="text-term-muted">
                  <span className="text-term-green">➜</span>{" "}
                  <span className="text-term-cyan">~</span> whoami
                </p>
                <header className="space-y-2 p-1">
                  <h1 className="text-2xl font-semibold tracking-tight text-term-foreground">
                    WonSangyeon
                  </h1>
                  <h2 className="text-sm font-medium text-term-cyan">
                    Frontend Engineer
                  </h2>
                  <h3 className="text-[13px] leading-relaxed font-normal text-term-muted">
                    도메인을 이해하고 도메인 지식과 AI를 곁에 두고
                    <br />
                    접근 가능하고 정확한 웹을 만듭니다.
                  </h3>
                </header>
              </div>

              <nav aria-label="Section" className="space-y-1">
                <p className="text-term-muted">
                  <span className="text-term-green">➜</span>{" "}
                  <span className="text-term-cyan">~</span> ls ./sections
                </p>
                <ul className="relative ml-1 space-y-0.5 border-l-2 border-term-border py-1 pl-4">
                  <li>
                    <a href="#about" className="term-nav-link">
                      <span className="term-nav-tick" aria-hidden />
                      <span className="term-nav-label">about.md</span>
                      <span className="term-nav-cursor" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href="#experience" className="term-nav-link">
                      <span className="term-nav-tick" aria-hidden />
                      <span className="term-nav-label">experience.md</span>
                      <span className="term-nav-cursor" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="term-nav-link">
                      <span className="term-nav-tick" aria-hidden />
                      <span className="term-nav-label">projects.md</span>
                      <span className="term-nav-cursor" aria-hidden />
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="mt-6 space-y-1 lg:mt-0">
              <p className="text-term-muted">
                <span className="text-term-green">➜</span>{" "}
                <span className="text-term-cyan">~</span> open ./contact
              </p>
              <div className="flex items-center gap-3 p-1">
                <a
                  href="https://github.com/wantbycre"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-term-muted transition-colors hover:text-term-foreground"
                >
                  <GitHubIcon />
                </a>
                <a
                  href="mailto:wantbycre@gmail.com"
                  aria-label="Gmail"
                  className="text-term-muted transition-colors hover:text-term-foreground"
                >
                  <GmailIcon />
                </a>
                <a
                  href="tel:010-2085-1230"
                  aria-label="전화 010-2085-1230"
                  className="text-term-muted transition-colors hover:text-term-foreground"
                >
                  <PhoneIcon />
                </a>
              </div>
              <p className="pt-2 text-term-muted">
                <span className="text-term-green">➜</span>{" "}
                <span className="text-term-cyan">~</span>{" "}
                <span className="inline-block h-3.5 w-2 animate-pulse bg-term-foreground/80 align-middle" />
              </p>
            </div>
          </div>
        </aside>

        {/* Right — scroll sections */}
        <main className="w-full flex-1 space-y-24 py-6 lg:py-24">
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />

          <p className="pt-8 pb-4 text-[12px] leading-relaxed text-muted/70 text-end">
            디자인은 창작이며 cursor, claude의 plan을 작성후 agent는
            grok,fable을 사용.
            <br />
            nextjs와 tailwind를 사용하며 netlify로 배포합니다.
          </p>
        </main>
      </div>
    </div>
  );
}
