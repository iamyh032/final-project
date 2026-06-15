import "../styles/index.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Next.js 앱 개발 요청",
  description: "Provides a seamless multi-screen navigation experience with a fixed bottom bar ensuring full content visibility across all pages for enhanced user interaction.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" style={{ height: "100%" }}>
      <body style={{ height: "100%", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
