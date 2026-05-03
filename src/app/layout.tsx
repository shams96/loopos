import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LoopOS | Transform Your Open Loop Organization",
  description: "LoopOS is an AI-native SaaS platform that eliminates Human Middleware. Achieve zero-loss operational efficiency with our Closed Loop Engine.",
  openGraph: {
    title: "LoopOS | AI-Native Operational Efficiency",
    description: "Transform your company into a Closed Loop organization. Automate feedback and strategic alignment with our Spec-First Engineering approach.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
