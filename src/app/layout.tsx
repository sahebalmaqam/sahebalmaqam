import type { Metadata, Viewport } from "next";
import { Cairo, Tajawal, Amiri } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/shared/ui/sonner";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["200", "300", "400", "500", "700", "800", "900"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "صاحب المقام | منصة الفلك والطاقة والميتافيزيقا",
    template: "%s | صاحب المقام",
  },
  description:
    "صاحب المقام منصة متخصصة في الفلك والطاقة والميتافيزيقا وأنثروبوصوفيا تحليل إشارات ورموز الحضارات القديمة وأكتشاف ما وراء الظواهر تعارف خطوبة زواج منصة صدفة تساعدك في إيجاد شريك الحياة المناسب بناء على التوافق الفكري والديني والإجتماعي وتوافق الأبراج أبحث عن شريكك وتواصل بكل أحترام وأمان البداية صدفة والنهاية نصيب قراءة الطيف البشري التحليل الطاقي الأبراج التاروت لغة الرموز بين الوعي واللاوعي تفسير الأحلام فك شيفرة العقل الباطن قراءة الكف قراءة الفنجان الخطوط كسجل روحي لسنا مجرد منصة بل فضاء وعي يتجاوز حدود المادة إلى حيث تلتقي الحكمة بالسر",
  keywords: [
    "صاحب المقام",
    "الفلك",
    "الأبراج",
    "التاروت",
    "تفسير الأحلام",
    "قراءة الكف",
    "قراءة الفنجان",
    "إشارات الكنوز",
    "بصير",
    "الطاقة",
    "الميتافيزيقا",
    "أنثروبوصوفيا",
    "صدفة",
    "الطيف البشري",
    "خرائط الميلاد",
  ],
  authors: [{ name: "صاحب المقام" }],
  creator: "صاحب المقام",
  publisher: "صاحب المقام",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/logo.png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "صاحب المقام | منصة الفلك والطاقة والميتافيزيقا",
    description:
      "فضاء وعي يتجاوز حدود المادة إلى حيث تلتقي الحكمة بالسر.",
    siteName: "صاحب المقام",
    locale: "ar-SA",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "صاحب المقام | منصة الفلك والطاقة والميتافيزيقا",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "صاحب المقام",
    description: "منصة الفلك والطاقة والميتافيزيقا",
    images: ["/og-image.png"],
  },
  alternates: {
    languages: {
      "ar": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} ${tajawal.variable} ${amiri.variable} antialiased noise-overlay`}
        style={{ fontFamily: "var(--font-cairo), sans-serif" }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-[200] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md"
        >
          تخطي للمحتوى الرئيسي
        </a>
        {children}
        <SonnerToaster position="top-center" richColors />
      </body>
    </html>
  );
}
