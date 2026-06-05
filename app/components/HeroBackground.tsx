// Hero 배경 — 움직임이 적은 은은한 글로우. 마우스 무관(모바일·데스크톱 동일).
// 배경 이미지는 추후 업로드 예정 → 아래 이미지 레이어 자리에 끼우면 된다.
export default function HeroBackground() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 overflow-hidden bg-[#0a0a0a]"
    >
      {/* ── 배경 이미지 자리 (추후 업로드) ──────────────
          import Image from "next/image";
          <Image src="/hero-bg.jpg" alt="" fill priority
            className="object-cover opacity-40" />
          위 글로우/비네팅과 함께 톤을 맞춘다. */}

      {/* 은은한 글로우 2개 */}
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />

      {/* 헤드라인 가독성용 미세 비네팅 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,_transparent_0%,_rgba(10,10,10,0.55)_100%)]" />
    </div>
  );
}
