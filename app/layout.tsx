import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Md Sadnan Hossen Shafin - Full Stack Developer",
  description:
    "Passionate Full Stack Developer specializing in MERN and Next.js, building scalable web applications with a focus on performance and user experience",
  keywords: [
    "Full Stack Developer",
    "MERN Stack",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "Web Development",
    "Md Sadnan Hossen Shafin",
  ],
  authors: [{ name: "Md Sadnan Hossen Shafin" }],
  creator: "Md Sadnan Hossen Shafin",
  metadataBase: new URL("https://shafin-portfolio-psi.vercel.app/"),
  openGraph: {
    title: "Md Sadnan Hossen Shafin - Full Stack Developer",
    description:
      "Passionate Full Stack Developer specializing in MERN and Next.js, building scalable web applications with a focus on performance and user experience",
    type: "website",
    locale: "en_US",
    siteName: "Md Sadnan Hossen Shafin Portfolio",
    images: [
      {
        url: "/images/profile.png",
        width: 1200,
        height: 630,
        alt: "Md Sadnan Hossen Shafin - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Sadnan Hossen Shafin - Full Stack Developer",
    description:
      "Passionate Full Stack Developer specializing in MERN and Next.js",
    images: ["/images/profile.png"],
    creator: "@yourtwitter",
  },
  icons: {
    icon: "/images/profile.png",
    shortcut: "/images/profile.png",
    apple: "/images/profile.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning>
      <head>
        <link
          rel="icon"
          href="/profile.png"
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
