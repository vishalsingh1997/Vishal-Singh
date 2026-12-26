import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import SiteBackground from "@/components/SiteBackground";
import MotionProvider from "@/components/MotionProvider";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const geist = localFont({ src: "./fonts/GeistVF.woff", variable: "--font-sans" });
const mono = localFont({ src: "./fonts/GeistMonoVF.woff", variable: "--font-mono" });

export const metadata = {
  title: "Vishal Singh | Full Stack Developer",
  description: "Portfolio of Vishal Singh, a full stack developer building thoughtful web experiences.",
};

const themeScript = `(function(){try{var saved=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=saved==='light'||saved==='dark'?saved:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className={`${geist.variable} ${mono.variable}`}>
        <SiteBackground />
        <MotionProvider><div className="site-shell">
          <Header />
          <main id="main-content">{children}</main>
          <footer className="site-footer wrap"><span>© {new Date().getFullYear()} Vishal Singh</span><span>Designed & built with care <span className="accent">✳</span></span></footer>
        </div></MotionProvider>
        <WhatsAppButton />
        <ToastContainer position="bottom-right" />
      </body>
    </html>
  );
}
