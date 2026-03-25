import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepak Ashok — AI Engineer & Full-Stack Developer",
  description:
    "Full-Stack AI Engineer based in Dublin, Ireland. Building LangGraph agents, RAG pipelines, and production-ready web applications.",
  keywords: ["AI Engineer", "Full Stack Developer", "LangGraph", "Next.js", "TypeScript", "Dublin", "RAG", "ChromaDB"],
  authors: [{ name: "Deepak Ashok" }],
  openGraph: {
    title: "Deepak Ashok — AI Engineer & Full-Stack Developer",
    description: "Building AI-powered products that actually ship.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Inter+Tight:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
