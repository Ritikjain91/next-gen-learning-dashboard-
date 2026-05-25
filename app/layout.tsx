import './globals.css'

export const metadata = {
  title: 'Student Dashboard',
  description: 'Next-Gen Learning Dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-neutral-950 text-neutral-100">{children}</body>
    </html>
  )
}