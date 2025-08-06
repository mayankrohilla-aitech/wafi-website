import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import { ScrollToTop } from "@/components/scroll-to-top"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "WAFI PLUS CAR CARE - Premium Car Care Services in Dubai",
  description: "Professional car washing and detailing services in Dubai. Premium car care, trusted service, lasting performance.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  )
}
