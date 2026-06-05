"use client";

import { useEffect, useState } from "react";

const HEADLINE = "우리 회사에 딱 맞는 AI 교육, 없을까?";

// 한 글자씩 찍히는 타입라이터 효과
function useTypewriter(text: string, speed = 110, startDelay = 500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(timer);
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, speed, startDelay]);

  const done = count >= text.length;
  return { typed: text.slice(0, count), done };
}

export default function Hero() {
  const { typed, done } = useTypewriter(HEADLINE);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* 배경 — 추후 '스포트라이트 카드' 애니메이션으로 교체할 자리 (임시 그라디언트) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(120,120,140,0.18),_transparent_60%)]"
      />

      {/* 배지 */}
      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/75 backdrop-blur">
        AI Native 기업으로 향하는 첫걸음
      </span>

      {/* 헤드라인 (타이핑) */}
      <h1
        aria-label={HEADLINE}
        className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl"
      >
        <span aria-hidden>{typed}</span>
        {/* 타이핑 끝나면 커서만 깜빡 */}
        <span
          aria-hidden
          className={`ml-1 inline-block w-[3px] -translate-y-1 self-stretch bg-white align-middle ${
            done ? "animate-cursor" : ""
          }`}
          style={{ height: "0.9em" }}
        />
      </h1>

      {/* 서브 — 핵심 커리어 3줄 */}
      <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
        SBS 전사 AI 교육부터 한국표준협회·한국능률협회 소속으로 수많은
        기업·기관을 교육해 왔습니다. 현장에 딱 맞는 맞춤형 커리큘럼과, 강의
        후에도 평생 활용하는 교재까지 함께 설계합니다.
        <br className="hidden sm:block" />
        <span className="text-white/90">
          {" "}
          평균 강의 만족도{" "}
          <strong className="font-semibold text-white">4.9 / 5.0</strong>.
        </span>
      </p>

      {/* CTA */}
      <a
        href="#programs"
        className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white/85"
      >
        강의 살펴보기
        <span aria-hidden>→</span>
      </a>

      {/* 스크롤 인디케이터 */}
      <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[11px] tracking-widest">SCROLL</span>
        <span className="animate-bounce text-lg leading-none" aria-hidden>
          ↓
        </span>
      </div>
    </section>
  );
}
