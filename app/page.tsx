import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

// 섹션 2~7은 아직 저충실도 와이어프레임 (다크 테마에 맞춰 색만 정리).
// Hero에 이어 위→아래로 한 섹션씩 본 스타일링 예정.
function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-b border-white/10 px-6 py-20 text-white/80"
    >
      <div className="mx-auto max-w-5xl">
        {/* 와이어프레임 식별용 라벨 — 스타일 단계에서 제거 */}
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-white/30">
          {label}
        </p>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* ── 1. Hero (스타일링 완료 1차) ─────────────── */}
        <Hero />

        {/* ── 2. About ────────────────────────────────── */}
        <Section id="about" label="2 · About (자기소개)">
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-lg bg-white/5 text-xs text-white/40">
              프로필 이미지
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">신동렬 (Dean)</h2>
              <p className="mt-1 text-white/60">
                AI · 생산성 크리에이터 / 노션스튜디오 Founder
              </p>
              <p className="mt-4 max-w-2xl text-white/60">
                [핵심 소개 한 문단 — 노션 인트로를 압축한 자기소개가 들어갈
                자리. 무엇을 하는 사람이고 왜 믿을 만한지 간결히.]
              </p>
              <p className="mt-3 max-w-2xl text-sm text-white/45">
                디자이너 출신 차별점 한 줄 — “복잡한 걸 명료하게 전달한다.”
              </p>
            </div>
          </div>
        </Section>

        {/* ── 3. 강의 / 프로그램 리스트 (핵심) ─────────── */}
        <Section
          id="programs"
          label="3 · 강의 / 프로그램 (⭐핵심, DB: projects 읽기)"
        >
          <h2 className="text-2xl font-bold text-white">
            무엇을 의뢰할 수 있나요
          </h2>
          <p className="mt-2 text-white/60">
            그리드 3×2 · hover 모션 · 1~5는 클릭 시 상세, 6은 클릭 시 문의로 연결
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Claude Cowork 강의",
              "Claude Code 강의",
              "Gemini 강의",
              "ChatGPT 강의",
              "Notion AI 강의",
            ].map((title) => (
              <div
                key={title}
                className="rounded-lg border border-white/10 p-5"
              >
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/45">
                  대상 · 다루는 내용 · 형태(시간/온·오프) · 후기
                </p>
              </div>
            ))}
            {/* 6번 커스텀 강의 — CTA 카드 (시각적으로 구분) */}
            <div className="rounded-lg border-2 border-white/70 bg-white/5 p-5">
              <h3 className="font-semibold text-white">커스텀 강의</h3>
              <p className="mt-2 text-sm text-white/70">
                딱 맞는 게 없으면, 맞춰 드립니다 → 클릭 시 바로 문의로 연결
              </p>
            </div>
          </div>
        </Section>

        {/* ── 4. 레퍼런스 + 성과 ──────────────────────── */}
        <Section id="proof" label="4 · 레퍼런스 + 성과 (사회적 증거)">
          <h2 className="text-2xl font-bold text-white">검증된 성과</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              ["4.9/5.0", "SBS 강의 만족도"],
              ["1위", "클래스101 노션 분야 (생산성 Top10)"],
              ["100+ · 5.0", "문토 후기·평점 (상위 0.003%)"],
              ["500건+", "컨설팅"],
            ].map(([num, label]) => (
              <div
                key={label}
                className="rounded-lg bg-white/5 p-4 text-center"
              >
                <div className="text-2xl font-bold text-white">{num}</div>
                <div className="mt-1 text-xs text-white/50">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 p-5 text-sm text-white/50">
              “텍스트 후기 인용 1” — 출처
            </div>
            <div className="rounded-lg border border-white/10 p-5 text-sm text-white/50">
              “텍스트 후기 인용 2” — 출처 / 문토 리뷰 링크
            </div>
          </div>
          <p className="mt-4 text-xs text-white/30">
            ※ 숫자 카운터 애니메이션 · 후기 캐러셀은 기능 단계에서
          </p>
        </Section>

        {/* ── 5. 경력 · 이력 / 대표 프로젝트 ──────────── */}
        <Section
          id="career"
          label="5 · 경력 · 이력 / 대표 프로젝트 (깊은 검증)"
        >
          <h2 className="text-2xl font-bold text-white">경력 타임라인</h2>
          <ul className="mt-6 space-y-3 border-l-2 border-white/15 pl-6">
            {[
              "한국표준협회 — 전문위원 (2025.10~)",
              "SBS A&T — 강사 (2025.11~)",
              "한국능률협회 — 전문위원 (2026.04~)",
              "러닝스푼즈 — 강사 (2026.03~)",
              "노션스튜디오 — Founder (2023.03~)",
              "퀀텀유니버스 (2022)",
              "올림플래닛 (2021~22)",
            ].map((item) => (
              <li key={item} className="text-sm text-white/60">
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-semibold text-white">대표 출강 사례</h3>
          <p className="mt-2 text-sm text-white/50">
            SBS 사장단~임직원 · GS그린에너지 · 아세아시멘트 · 안성시청 ·
            아시아나IDT 등 (현장 사진 활용)
          </p>
          <p className="mt-4 text-xs text-white/30">
            예정(선택 노출): 기업용 AI 책 출판 · 인프런 강의 론칭
          </p>
        </Section>

        {/* ── 6. How I Work ───────────────────────────── */}
        <Section id="how" label="6 · How I Work (일하는 방식·차별화)">
          <h2 className="text-2xl font-bold text-white">이렇게 일합니다</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "사용자 중심 사고",
              "콘텐츠 제작 능력",
              "전략적 접근",
              "적응력 & 학습 태도",
            ].map((title) => (
              <div
                key={title}
                className="rounded-lg border border-white/10 p-5"
              >
                <div className="mb-3 h-8 w-8 rounded bg-white/10" />
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-1 text-xs text-white/45">설명 한 줄</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 7. Contact / 강의 문의 ──────────────────── */}
        <Section id="contact" label="7 · Contact (전환, DB: contacts 쓰기)">
          <h2 className="text-2xl font-bold text-white">강의 문의</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <form className="space-y-3">
              {["이름", "이메일", "소속 / 회사"].map((ph) => (
                <input
                  key={ph}
                  placeholder={ph}
                  className="w-full rounded border border-white/15 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/40"
                />
              ))}
              <textarea
                placeholder="문의 내용"
                rows={4}
                className="w-full rounded border border-white/15 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/40"
              />
              <button
                type="button"
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
              >
                문의 보내기
              </button>
            </form>
            <div className="space-y-4 text-sm text-white/60">
              <p className="font-semibold text-white">바로 연락하기</p>
              <p>전화: [번호]</p>
              <p>이메일: dean@notionstudio.info</p>
              <a
                href="#"
                className="inline-block rounded-full border border-white/30 px-5 py-2.5 font-medium text-white"
              >
                강의 소개서 PDF 다운로드
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="px-6 py-10 text-center text-xs text-white/40">
        <p>연락처 · SNS · 맨 위로</p>
        <p className="mt-2">© 2026 신동렬 (Dean)</p>
      </footer>
    </>
  );
}
