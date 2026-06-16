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
  metadataBase: new URL("https://kmrdigital.kazimamun.net"),
  title: {
    default: "KMR Digital - Transform Your Business Vision Into Reality",
    template: "%s | KMR Digital"
  },
  description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
  keywords: ["digital transformation", "software development", "cloud solutions", "cybersecurity", "data analytics", "UI/UX design", "IT consulting"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "KMR Digital",
    title: "KMR Digital - Transform Your Business Vision Into Reality",
    description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }]
  },
  twitter: {
    card: "summary_large_image",
    title: "KMR Digital - Transform Your Business Vision Into Reality",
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
              name: "KMR Digital",
              url: "https://kmrdigital.kazimamun.net",
              logo: "https://kmrdigital.kazimamun.net/logo.png",
              description: "We partner with forward-thinking businesses to design and deliver cutting-edge digital solutions that drive growth, efficiency, and lasting impact.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Narayanganj & Ashuganj",
                addressRegion: "Dhaka",
                postalCode: "1400",
                addressCountry: "BD"
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+8801775299499",
                contactType: "sales"
              },
              sameAs: [
                "https://linkedin.com/company/kmrdigital",
                "https://twitter.com/kmrdigital"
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
