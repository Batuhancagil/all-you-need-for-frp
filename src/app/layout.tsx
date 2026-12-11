import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import TopNav from "./top-nav";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AllYouNeedForFRP",
    template: "%s · AllYouNeedForFRP",
  },
  description: "Voice, video, chat, dice and character sheets for your tabletop sessions, in one browser tab.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e7" },
    { media: "(prefers-color-scheme: dark)", color: "#13100d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("aynfrp:theme")||"dark";document.documentElement.classList.toggle("dark",t!=="light");}catch(_){}})();`,
          }}
        />
      </head>
      <body className="app-surface min-h-screen antialiased">
        <Providers>
          <TopNav />
          {children}
        </Providers>
      </body>
    </html>
  );
}
