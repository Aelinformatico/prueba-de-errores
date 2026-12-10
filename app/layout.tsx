import type { Metadata, Viewport } from "next"

import "./globals.css"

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
    <html lang="es" suppressHydrationWarning className="antialiased">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/diet-sprite.webp"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
