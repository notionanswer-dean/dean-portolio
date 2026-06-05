import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Pretendard 가변 폰트 (weight 45~920 전 범위를 파일 하나로 처리)
const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "신동렬(Dean) · 기업 맞춤 AI 교육",
  description:
    "현장에서 바로 쓰는 실무 AI 교육. 기업 맞춤 커리큘럼으로 Claude, Gemini, ChatGPT, Notion AI 강의를 설계합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
