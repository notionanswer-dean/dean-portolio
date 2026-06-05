"use client";

import { useState } from "react";

// Hero_ref.png 메뉴바 참고 — 좌측 로고 · 중앙 메뉴 · 우측 CTA, 다크 위 투명 오버레이
const NAV_ITEMS = [
  { label: "소개", href: "#about" },
  { label: "강의", href: "#programs" },
  { label: "레퍼런스", href: "#proof" },
  { label: "경력", href: "#career" },
  { label: "문의", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        {/* 로고 */}
        <a href="#hero" className="text-lg font-bold tracking-tight text-white">
          Dean<span className="text-white/40">.</span>
        </a>

        {/* 중앙 메뉴 (데스크톱) */}
        <ul className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 우측 CTA (데스크톱) */}
        <a
          href="#contact"
          className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-white/85 md:inline-block"
        >
          강의 문의하기
        </a>

        {/* 햄버거 (모바일) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* 모바일 드롭다운 메뉴 */}
      {open && (
        <div className="border-t border-white/10 bg-black/95 backdrop-blur md:hidden">
          <ul className="flex flex-col px-6 py-4 text-white/80">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-black"
              >
                강의 문의하기
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
