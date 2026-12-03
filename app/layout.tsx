import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { LangProvider } from "@/contexts/language-context"
import "./globals.css"

const title = "Gabriel Dias Menezes — Backend Developer (Java · Spring Boot)"
const description =
  "Portfólio de Gabriel Dias Menezes: desenvolvedor Backend em formação, com projetos em Java, Spring Boot, APIs REST, JWT, PostgreSQL e Docker. Buscando estágio em Backend e Engenharia de Software."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "pt_BR" },
  twitter: { card: "summary", title, description },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#060913",
  colorScheme: "dark",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700;900&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Raleway:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
        <Analytics />
      </body>
    </html>
  )
}
