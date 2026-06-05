// 포트폴리오 전체 와이어프레임 (저충실도)
// 기획서(docs/planning.md) 4번 정보구조 기준 — 7개 섹션 골격.
// 이 단계의 목표: 스타일이 아니라 "섹션 순서 + 담을 내용 + 흐름"을 확인하는 것.
// 스타일은 다음 단계에서 Hero부터 위→아래로 한 섹션씩 입힌다.

// 섹션 경계만 눈에 보이도록 최소한의 래퍼. (와이어프레임용, 추후 교체)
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
      className="border-b border-dashed border-zinc-300 px-6 py-16"
    >
      <div className="mx-auto max-w-5xl">
        {/* 와이어프레임 식별용 라벨 — 스타일 단계에서 제거 */}
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-zinc-400">
          {label}
        </p>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="font-sans text-zinc-800">
      {/* ── 상단 네비게이션 ─────────────────────────── */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-semibold">신동렬 · Dean</span>
          <ul className="hidden gap-6 text-sm text-zinc-600 sm:flex">
            <li>
              <a href="#about">소개</a>
            </li>
            <li>
              <a href="#programs">강의</a>
            </li>
            <li>
              <a href="#proof">레퍼런스</a>
            </li>
            <li>
              <a href="#career">경력</a>
            </li>
            <li>
              <a href="#contact">문의</a>
            </li>
          </ul>
          <a
            href="#contact"
            className="rounded-full border border-zinc-800 px-4 py-1.5 text-sm font-medium"
          >
            강의 문의하기
          </a>
        </nav>
      </header>

      <main>
        {/* ── 1. Hero ─────────────────────────────────── */}
        <Section id="hero" label="1 · Hero">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight">
            우리 회사에 딱 맞는 AI 교육, 없을까?
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-600">
            현장에서 바로 쓰는 맞춤 커리큘럼으로 답합니다.
          </p>
          <p className="mt-3 text-sm text-zinc-500">
            SBS A&amp;T · 한국표준협회 · 한국능률협회 · 러닝스푼즈
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white"
            >
              강의 문의하기
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-400 px-6 py-3 text-sm font-medium"
            >
              강의 소개서 받기
            </a>
          </div>
          <p className="mt-8 text-xs text-zinc-400">
            ※ 애니메이션 / 3D 모션은 마지막 “와우” 단계에서 추가
          </p>
        </Section>

        {/* ── 2. About ────────────────────────────────── */}
        <Section id="about" label="2 · About (자기소개)">
          <div className="flex flex-col gap-6 sm:flex-row">
            {/* 프로필 이미지 자리 */}
            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xs text-zinc-400">
              프로필 이미지
            </div>
            <div>
              <h2 className="text-2xl font-bold">신동렬 (Dean)</h2>
              <p className="mt-1 text-zinc-600">
                AI · 생산성 크리에이터 / 노션스튜디오 Founder
              </p>
              <p className="mt-4 max-w-2xl text-zinc-600">
                [핵심 소개 한 문단 — 노션 인트로를 압축한 자기소개가 들어갈
                자리. 무엇을 하는 사람이고 왜 믿을 만한지 간결히.]
              </p>
              <p className="mt-3 max-w-2xl text-sm text-zinc-500">
                디자이너 출신 차별점 한 줄 — “복잡한 걸 명료하게 전달한다.”
              </p>
            </div>
          </div>
        </Section>

        {/* ── 3. 강의 / 프로그램 리스트 (핵심) ─────────── */}
        <Section id="programs" label="3 · 강의 / 프로그램 (⭐핵심, DB: projects 읽기)">
          <h2 className="text-2xl font-bold">무엇을 의뢰할 수 있나요</h2>
          <p className="mt-2 text-zinc-600">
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
                className="rounded-lg border border-zinc-300 p-5"
              >
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-zinc-500">
                  대상 · 다루는 내용 · 형태(시간/온·오프) · 후기
                </p>
              </div>
            ))}
            {/* 6번 커스텀 강의 — CTA 카드 (시각적으로 구분) */}
            <div className="rounded-lg border-2 border-zinc-900 bg-zinc-50 p-5">
              <h3 className="font-semibold">커스텀 강의</h3>
              <p className="mt-2 text-sm text-zinc-600">
                딱 맞는 게 없으면, 맞춰 드립니다 → 클릭 시 바로 문의로 연결
              </p>
            </div>
          </div>
        </Section>

        {/* ── 4. 레퍼런스 + 성과 ──────────────────────── */}
        <Section id="proof" label="4 · 레퍼런스 + 성과 (사회적 증거)">
          <h2 className="text-2xl font-bold">검증된 성과</h2>
          {/* 숫자 스트립 */}
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              ["4.9/5.0", "SBS 강의 만족도"],
              ["1위", "클래스101 노션 분야 (생산성 Top10)"],
              ["100+ · 5.0", "문토 후기·평점 (상위 0.003%)"],
              ["500건+", "컨설팅"],
            ].map(([num, label]) => (
              <div
                key={label}
                className="rounded-lg bg-zinc-100 p-4 text-center"
              >
                <div className="text-2xl font-bold">{num}</div>
                <div className="mt-1 text-xs text-zinc-500">{label}</div>
              </div>
            ))}
          </div>
          {/* 후기 */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-zinc-300 p-5 text-sm text-zinc-500">
              “텍스트 후기 인용 1” — 출처
            </div>
            <div className="rounded-lg border border-zinc-300 p-5 text-sm text-zinc-500">
              “텍스트 후기 인용 2” — 출처 / 문토 리뷰 링크
            </div>
          </div>
          <p className="mt-4 text-xs text-zinc-400">
            ※ 숫자 카운터 애니메이션 · 후기 캐러셀은 기능 단계에서
          </p>
        </Section>

        {/* ── 5. 경력 · 이력 / 대표 프로젝트 ──────────── */}
        <Section id="career" label="5 · 경력 · 이력 / 대표 프로젝트 (깊은 검증)">
          <h2 className="text-2xl font-bold">경력 타임라인</h2>
          <ul className="mt-6 space-y-3 border-l-2 border-zinc-300 pl-6">
            {[
              "한국표준협회 — 전문위원 (2025.10~)",
              "SBS A&T — 강사 (2025.11~)",
              "한국능률협회 — 전문위원 (2026.04~)",
              "러닝스푼즈 — 강사 (2026.03~)",
              "노션스튜디오 — Founder (2023.03~)",
              "퀀텀유니버스 (2022)",
              "올림플래닛 (2021~22)",
            ].map((item) => (
              <li key={item} className="text-sm text-zinc-600">
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-semibold">대표 출강 사례</h3>
          <p className="mt-2 text-sm text-zinc-500">
            SBS 사장단~임직원 · GS그린에너지 · 아세아시멘트 · 안성시청 ·
            아시아나IDT 등 (현장 사진 활용)
          </p>
          <p className="mt-4 text-xs text-zinc-400">
            예정(선택 노출): 기업용 AI 책 출판 · 인프런 강의 론칭
          </p>
        </Section>

        {/* ── 6. How I Work ───────────────────────────── */}
        <Section id="how" label="6 · How I Work (일하는 방식·차별화)">
          <h2 className="text-2xl font-bold">이렇게 일합니다</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "사용자 중심 사고",
              "콘텐츠 제작 능력",
              "전략적 접근",
              "적응력 & 학습 태도",
            ].map((title) => (
              <div
                key={title}
                className="rounded-lg border border-zinc-300 p-5"
              >
                {/* 아이콘 자리 */}
                <div className="mb-3 h-8 w-8 rounded bg-zinc-200" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-xs text-zinc-500">설명 한 줄</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 7. Contact / 강의 문의 ──────────────────── */}
        <Section id="contact" label="7 · Contact (전환, DB: contacts 쓰기)">
          <h2 className="text-2xl font-bold">강의 문의</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            {/* 문의 폼 */}
            <form className="space-y-3">
              <input
                placeholder="이름"
                className="w-full rounded border border-zinc-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="이메일"
                className="w-full rounded border border-zinc-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="소속 / 회사"
                className="w-full rounded border border-zinc-300 px-3 py-2 text-sm"
              />
              <textarea
                placeholder="문의 내용"
                rows={4}
                className="w-full rounded border border-zinc-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                className="w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white"
              >
                문의 보내기
              </button>
            </form>
            {/* 직접 연락 + PDF */}
            <div className="space-y-4 text-sm text-zinc-600">
              <p className="font-semibold text-zinc-800">바로 연락하기</p>
              <p>전화: [번호]</p>
              <p>이메일: dean@notionstudio.info</p>
              <a
                href="#"
                className="inline-block rounded-full border border-zinc-400 px-5 py-2.5 font-medium"
              >
                강의 소개서 PDF 다운로드
              </a>
            </div>
          </div>
        </Section>
      </main>

      {/* ── Footer ────────────────────────────────────── */}
      <footer className="px-6 py-10 text-center text-xs text-zinc-400">
        <p>연락처 · SNS · 맨 위로</p>
        <p className="mt-2">© 2026 신동렬 (Dean)</p>
      </footer>
    </div>
  );
}
