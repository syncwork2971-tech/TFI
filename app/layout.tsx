import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site.config";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { RegistrationProvider } from "@/components/registration/RegistrationContext";
import RegistrationModal from "@/components/registration/RegistrationModal";
import { headers } from "next/headers";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  openGraph: {
    images: [siteConfig.seo.defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.seo.twitterHandle,
  },
  icons: {
    icon: '/images/favicon.png',
  }
};

import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = headers();
  const isMaintenance = headersList.get('x-maintenance') === 'true';

  return (
    <html lang="en">
      <head>
        {/* Google Analytics & Search Console Tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-58TD683F77"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-58TD683F77');
          `}
        </Script>
      </head>
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${bebasNeue.variable} antialiased`}
      >
        {isMaintenance ? (
          <main className="min-h-screen">
            {children}
          </main>
        ) : (
          <RegistrationProvider>
            <Header />
            <main className="min-h-screen pt-20">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <RegistrationModal />
          </RegistrationProvider>
        )}
      </body>
    </html>
  );
}
