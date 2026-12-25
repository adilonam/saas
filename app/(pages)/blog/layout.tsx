import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productivity Guides & Free Tool Tutorials",
  description:
    "Free productivity guides and tool tutorials for PDF, calculators, AI writing, and workflows. Practical how-tos that link to free eProd tools—no sign-up.",
  keywords:
    "productivity blog, productivity tips, PDF tools guide, calculator tutorials, free online tools, eProd guides",
  alternates: {
    canonical: "https://www.eprod.io/blog",
    types: {
      "application/rss+xml": "https://www.eprod.io/blog/rss.xml",
    },
  },
  openGraph: {
    title: "Productivity Guides & Free Tool Tutorials | eProd",
    description:
      "Free productivity guides and tool tutorials for PDF, calculators, AI writing, and workflows. Practical how-tos that link to free eProd tools—no sign-up.",
    url: "https://www.eprod.io/blog",
    siteName: "eProd",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Productivity Guides & Free Tool Tutorials | eProd",
    description:
      "Free productivity guides and tool tutorials for PDF, calculators, AI writing, and workflows. Practical how-tos that link to free eProd tools—no sign-up.",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
