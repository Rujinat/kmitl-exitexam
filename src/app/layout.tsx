import type { Metadata } from "next";
import { Prompt, Nunito } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import AuthModal from "@/components/AuthModal";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-prompt",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "KMITL TOEIC Quest | A2 → Exit Exam",
  description:
    "เว็บฝึกสอบ TOEIC สไตล์เกมมิฟิเคชันสำหรับนักศึกษา สจล. ปูพื้นฐานจาก A2 สู่ Exit Exam ครบทั้ง Vocab, Grammar, Reading และ Listening",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${prompt.variable} ${nunito.variable}`}>
      <body className="font-[family-name:var(--font-prompt),var(--font-nunito),sans-serif] min-h-screen bg-[#FFFBF7] text-slate-800">
        <AppProvider>
          <SplashScreen />
          <Navbar />
          <AuthModal />
          <main className="lg:pl-64 pb-24 lg:pb-10 min-h-screen">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-7">
              {children}
            </div>
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
