import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "株式会社 日の出建設 | HINODE CONSTRUCTION",
  description:
    "土木・建設・インフラ整備を通じ、地域社会の礎を築く。確かな技術と誠実な姿勢で、未来の暮らしを支えます。",
  openGraph: {
    title: "株式会社 日の出建設 | HINODE CONSTRUCTION",
    description: "土木・建設・インフラ整備を通じ、地域社会の礎を築く。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
