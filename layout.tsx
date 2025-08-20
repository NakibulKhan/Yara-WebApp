import { QAPairsProvider } from "../context/QAPairsContext"
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MindCare Mental Health App',
  description: 'Created by KTR',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
    return (
      <html lang="en">
        <body>
          <QAPairsProvider>{children}</QAPairsProvider>
        </body>
      </html>
    )
}
