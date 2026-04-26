import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "파키 — 내 파충류 다이어리",
  description: "도마뱀과 특수 반려동물을 위한 모바일 사육 다이어리",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#476b3e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-background shadow-sm">
          {children}
        </div>
      </body>
    </html>
  );
}
