import type { Metadata, Viewport } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Tu Dieta",
  description:
    "Ideas de alimentación saludable con platos equilibrados, frutas y verduras.",
  applicationName: "Tu Dieta",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Tu Dieta",
    description:
      "Ideas de alimentación saludable con platos equilibrados, frutas y verduras.",
    type: "website",
    locale: "es_ES",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
