import "./globals.css";
import { Providers } from "@/components/Providers/Providers";
import Script from "next/script";
import { Poppins } from 'next/font/google';
import { AosInit } from "@/components/AosAnimate/AosInit";

const poppins = Poppins({
  weight: ['200', '300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

// 🔒 ID do GTM vindo de variável de ambiente (fallback incluso)
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata = {
  title: "The LProject — Digital Products & Design Systems",
  description: "The LProject is your ultimate toolkit for building exceptional digital experiences. Discover reusable components, dark and light themes, and clean layouts.",
  author: {
    name: "AllRox",
    url: "https://allrox.com.br",
  },
  keywords: [
    "LProject",
    "Design System",
    "Component Library",
    "Digital Products",
    "UI Components",
    "Web Development",
    "Design Tools",
    "Reusable Components",
    "Dark Mode",
    "Light Mode",
  ],
  openGraph: {
    type: 'website',
    url: 'https://thelproject.allrox.com.br/',
    title: 'The LProject — Digital Products & Design Systems',
    description: 'Build stunning digital experiences with our component-driven approach.',
    images: [
      {
        url: 'https://thelproject.allrox.com.br/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'The LProject Open Graph Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The LProject — Digital Products & Design Systems',
    description: 'Build stunning digital experiences with our component-driven approach.',
    images: ['https://thelproject.allrox.com.br/og-image.webp'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className="dark" suppressHydrationWarning>
      <body className={poppins.className}>
        <Providers>
          <main className="min-h-screen">
            {children}
          </main>
        </Providers>

        <AosInit />

        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Inicializa dataLayer */}
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];`}
        </Script>

        {/* GTM script principal */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}'+dl;
              f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
      </body>
    </html>
  );
}
