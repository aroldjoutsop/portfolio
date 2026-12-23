import '@/app/globals.css'
import { Inter, Manrope } from "next/font/google";
import ThemeProvider from '@/components/ThemeProvider'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import ScrollProgress from '@/components/ScrollProgress'
import { LanguageProvider } from '@/i18n/LanguageContext'
import type { Lang } from '@/i18n/locale'
import WhatsAppButton from '@/components/WhatsAppButton'
import { siteJsonLd } from '@/config/structured-data'

const inter = Inter({ subsets: ["latin"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display" });

/** <html> commun aux deux layouts racine, (fr) et en : la langue est écrite dans le HTML servi. */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${inter.className} ${manrope.variable}`}>
        {/* Splash screen: pure CSS so it paints instantly and fades out without JS */}
        <div
          aria-hidden="true"
          className="splash fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,#2b8c4c_0%,#1f7a3d_40%,#14532d_100%)]"
        >
          <div className="splash-logo flex flex-col items-center px-6 text-center font-display">
            <span className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">Arol Djoutsop</span>
            <span className="mt-3 text-xs font-medium uppercase tracking-[0.3em] text-white/70 sm:text-sm">Dejesus</span>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(lang)) }}
        />
        <ThemeProvider>
          <LanguageProvider lang={lang}>
            <ScrollProgress />
            <Analytics />
            <SpeedInsights />
            <div className="relative h-screen">
              <div className="relative z-10 flex flex-col h-full">
                {children}
                <WhatsAppButton />
              </div>
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
} 