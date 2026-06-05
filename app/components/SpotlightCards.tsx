"use client";

import { useRef } from "react";

// Hero_BG_Card_ref.jpg 느낌 — 다크하게 깔린 세로 카드 격자(라인아트 + 제목/설명/CTA),
// 하나는 파란 하이라이트. 평소엔 어둑하고 마우스 주변만 손전등처럼 또렷해진다. (임시 목업)
type Card = { title: string; desc: string; cta: string; accent?: boolean };

const CARDS: Card[] = [
  { title: "Claude Cowork", desc: "협업형 AI로 실무 속도를 높이는 법", cta: "자세히" },
  { title: "Custom Curriculum", desc: "회사에 딱 맞춘 맞춤 커리큘럼 설계", cta: "문의하기", accent: true },
  { title: "Claude Code", desc: "개발·자동화를 코드로 다루는 실습", cta: "자세히" },
  { title: "Field Automation", desc: "현장 업무를 자동화로 줄이는 워크플로우", cta: "자세히" },
  { title: "Notion AI", desc: "지식관리·문서를 AI로 정리", cta: "자세히" },
  { title: "Prompt Strategy", desc: "성과로 이어지는 프롬프트 설계", cta: "자세히" },
  { title: "ChatGPT", desc: "업무 전반에 바로 쓰는 활용법", cta: "자세히" },
  { title: "Gemini", desc: "멀티모달 AI 실무 적용", cta: "자세히" },
  { title: "Data Analysis", desc: "데이터를 묻고 답하는 분석 자동화", cta: "자세히" },
  { title: "Content Studio", desc: "기획·제작을 AI로 가속", cta: "자세히" },
  { title: "Enterprise Rollout", desc: "전사 도입과 정착 전략", cta: "문의하기" },
  { title: "1:1 Consulting", desc: "조직 상황에 맞춘 컨설팅", cta: "문의하기" },
  { title: "Lifetime Material", desc: "강의 후에도 평생 쓰는 교재", cta: "자세히" },
  { title: "Meeting Notes", desc: "회의록·요약 자동화", cta: "자세히" },
  { title: "Research", desc: "리서치 속도를 끌어올리는 법", cta: "자세히" },
  { title: "AI Native", desc: "AI Native 조직으로 가는 첫걸음", cta: "자세히" },
];

// 목업용 미니 라인아트 (index로 도형 변형)
function Shape({ i }: { i: number }) {
  const v = i % 5;
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden
    >
      {v === 0 && <circle cx="24" cy="24" r="16" />}
      {v === 1 && (
        <>
          <rect x="10" y="10" width="28" height="28" rx="2" />
          <rect x="18" y="18" width="12" height="12" />
        </>
      )}
      {v === 2 && (
        <>
          <line x1="24" y1="6" x2="24" y2="42" />
          <line x1="6" y1="24" x2="42" y2="24" />
          <circle cx="24" cy="24" r="8" />
        </>
      )}
      {v === 3 && <polygon points="24,7 41,37 7,37" />}
      {v === 4 && (
        <>
          <circle cx="24" cy="24" r="6" />
          <circle cx="24" cy="24" r="13" />
          <circle cx="24" cy="24" r="20" />
        </>
      )}
    </svg>
  );
}

function CardGrid({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute inset-0 grid auto-rows-fr grid-cols-3 gap-3 p-3 sm:grid-cols-4 lg:grid-cols-5 ${className}`}
      style={style}
    >
      {CARDS.map((card, i) => (
        <div
          key={i}
          className={`flex flex-col justify-between overflow-hidden rounded-2xl border p-4 ${
            card.accent
              ? "border-blue-400/60 bg-blue-600 text-white"
              : "border-white/20 bg-white/[0.02] text-white"
          }`}
        >
          <Shape i={i} />
          <div className="mt-4">
            <h3 className="text-sm font-semibold">{card.title}</h3>
            <p className="mt-1 text-[11px] leading-snug text-white/70">
              {card.desc}
            </p>
            <span className="mt-3 inline-block rounded-md border border-white/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider">
              {card.cta}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SpotlightCards() {
  const ref = useRef<HTMLDivElement>(null);

  // 마우스 위치를 CSS 변수로 직접 반영 (리렌더 없이 부드럽게)
  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  // 오버레이 = 배경색(#0a0a0a) radial 두 겹.
  //  1) 중앙 텍스트 영역은 항상 덮어 카드가 비치지 않게 (마우스 무관)
  //  2) 마우스 주변만 투명 → 카드가 손전등처럼 드러나고, 바깥은 어둑하게 덮음
  const overlayStyle: React.CSSProperties = {
    background: [
      "radial-gradient(ellipse 560px 320px at 50% 46%, #0a0a0a 52%, rgba(10,10,10,0) 100%)",
      "radial-gradient(circle 240px at var(--x) var(--y), rgba(10,10,10,0) 0%, rgba(10,10,10,0) 38%, rgba(10,10,10,0.86) 80%)",
    ].join(", "),
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      aria-hidden
      className="absolute inset-0 -z-10 overflow-hidden bg-[#0a0a0a]"
      style={{ "--x": "50%", "--y": "40%" } as React.CSSProperties}
    >
      {/* 카드 격자 — 항상 밝게 깔아두고, 오버레이로 가린다 */}
      <CardGrid className="opacity-100" />

      {/* 손전등 오버레이 + 중앙 텍스트 보호 */}
      <div className="pointer-events-none absolute inset-0" style={overlayStyle} />
    </div>
  );
}
