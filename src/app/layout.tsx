import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/*
  Plus Jakarta Sans: geometrisk och lugn för rubriker och löptext.
  JetBrains Mono: byggd för kod, med tydlig skillnad mellan 0/O, 1/l/I
  och tecken som => och !==, vilket är precis det spelen tränar på.
*/
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Memory för kod",
    template: "%s · Memory för kod",
  },
  description:
    "Memoryspel med faktarutor och kodexempel för att repetera programmering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
