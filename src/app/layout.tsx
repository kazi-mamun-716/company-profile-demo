import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import ThemeProvider from "@/src/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apexdigital.com"),
  title: {
    default: "Apex Digital - Transform Your Business Vision Into Reality",
    template: "%s | Apex Digital"
  },
  description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
  keywords: ["digital transformation", "software development", "cloud solutions", "cybersecurity", "data analytics", "UI/UX design", "IT consulting"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Apex Digital",
    title: "Apex Digital - Transform Your Business Vision Into Reality",
    description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Digital - Transform Your Business Vision Into Reality",
    description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Apex Digital",
              url: "https://apexdigital.com",
              logo: "https://apexdigital.com/logo.png",
              description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "San Francisco",
                addressRegion: "CA",
                postalCode: "94105",
                addressCountry: "US"
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-234-567-890",
                contactType: "sales"
              },
              sameAs: [
                "https://linkedin.com/company/apexdigital",
                "https://twitter.com/apexdigital"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
