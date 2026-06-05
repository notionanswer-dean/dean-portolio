"use client";

import { useEffect, useState } from "react";
import HeroBackground from "./HeroBackground";

// 고정 앞부분 + 끝부분만 교체되는 "질문→답" 토글 타이핑
const PREFIX = "우리 회사에 딱 맞는 AI 교육";
const SUFFIXES = [", 없을까?", "은 노션스튜디오에서"];
const ARIA_HEADLINE = PREFIX + SUFFIXES[0];

// 타이핑 속도/대기 (느긋하게)
const TYPE_SPEED = 200; // 한 글자 입력 간격
const DELETE_SPEED = 100; // 한 글자 삭제 간격
const HOLD_AFTER_TYPE = 5500; // 문구 완성 후 대기
const HOLD_AFTER_DELETE = 700; // 다 지운 뒤 다음 문구까지 대기

// 1) prefix를 한 번 타이핑한 뒤, 2) suffix만 타이핑↔삭제를 순환
function useToggleTypewriter() {
  const [prefixLen, setPrefixLen] = useState(0);
  const [suffixLen, setSuffixLen] = useState(0);
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const prefixDone = prefixLen >= PREFIX.length;

  // prefix 타이핑 (최초 1회)
  useEffect(() => {
    if (prefixDone) return;
    const t = setTimeout(() => setPrefixLen((n) => n + 1), TYPE_SPEED);
    return () => clearTimeout(t);
  }, [prefixLen, prefixDone]);

  // suffix 타이핑 ↔ 삭제 순환
  useEffect(() => {
    if (!prefixDone) return;
    const current = SUFFIXES[idx];

    // 타이핑 중
    if (!deleting && suffixLen < current.length) {
      const t = setTimeout(() => setSuffixLen((n) => n + 1), TYPE_SPEED);
      return () => clearTimeout(t);
    }
    // 다 썼으면 잠시 멈춤(산만하지 않게) 후 삭제 시작
    if (!deleting && suffixLen === current.length) {
      const t = setTimeout(() => setDeleting(true), HOLD_AFTER_TYPE);
      return () => clearTimeout(t);
    }
    // 삭제 중
    if (deleting && suffixLen > 0) {
      const t = setTimeout(() => setSuffixLen((n) => n - 1), DELETE_SPEED);
      return () => clearTimeout(t);
    }
    // 다 지웠으면 다음 문구로
    if (deleting && suffixLen === 0) {
      const t = setTimeout(() => {
        setDeleting(false);
        setIdx((i) => (i + 1) % SUFFIXES.length);
      }, HOLD_AFTER_DELETE);
      return () => clearTimeout(t);
    }
  }, [prefixDone, deleting, suffixLen, idx]);

  return PREFIX.slice(0, prefixLen) + SUFFIXES[idx].slice(0, suffixLen);
}

export default function Hero() {
  const typed = useToggleTypewriter();

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* 배경 — 움직임 적은 은은한 글로우 (배경 이미지 추후 업로드) */}
      <HeroBackground />

      {/* 좌측 카피 / 우측 비주얼 (모바일 세로 → 데스크톱 가로) */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-12 px-6 py-28 lg:flex-row lg:items-center">
        {/* ── 좌측: 카피 (좌측 정렬) ───────────────── */}
        <div className="w-full min-w-0 text-left lg:flex-1">
            {/* 배지 */}
            <span className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-medium tracking-wide text-white">
              AI Native 기업으로 향하는 첫걸음
            </span>

            {/* 헤드라인 (토글 타이핑) — break-keep으로 한국어 어절 단위 줄바꿈 */}
            <h1
              aria-label={ARIA_HEADLINE}
              className="mt-6 break-keep text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span aria-hidden>{typed}</span>
              <span
                aria-hidden
                className="ml-1 inline-block w-[3px] -translate-y-1 animate-cursor bg-white align-middle"
                style={{ height: "0.9em" }}
              />
            </h1>

            {/* 서브 — 핵심 커리어 */}
            <p className="mt-7 max-w-xl text-pretty break-keep text-base leading-relaxed text-white/65 sm:text-lg">
              SBS 전사 AI 교육부터 한국표준협회·한국능률협회 소속으로 수많은
              기업·기관을 교육해 왔습니다. 현장에 딱 맞는 맞춤형 커리큘럼과,
              강의 후에도 평생 활용하는 교재까지 함께 설계합니다.{" "}
              <span className="text-white/90">
                평균 강의 만족도{" "}
                <strong className="font-semibold text-white">4.9 / 5.0</strong>.
              </span>
            </p>

            {/* CTA */}
            <a
              href="#programs"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white/85"
            >
              강의 살펴보기
              <span aria-hidden>→</span>
            </a>
          </div>

          {/* ── 우측: 비주얼 자리 (이미지 추후 업로드, 모바일 숨김) ── */}
          <div className="relative hidden aspect-square w-full items-center justify-center lg:flex lg:flex-1">
            {/* 파란 글로우 */}
            <div
              aria-hidden
              className="absolute h-3/4 w-3/4 rounded-full bg-blue-500/25 blur-[90px]"
            />
            {/* 임시 글래스 오브젝트 — 추후 3D/이미지로 교체 */}
            <div
              aria-hidden
              className="relative h-3/5 w-3/5 rotate-12 rounded-[2rem] border border-white/15 bg-gradient-to-br from-blue-300/25 to-blue-700/25 shadow-2xl backdrop-blur-sm"
            />
          </div>
      </div>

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
