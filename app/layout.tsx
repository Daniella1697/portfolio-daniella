import './globals.css'
import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Daniella — Portfólio',
  description: 'Portfólio profissional de Daniella — Consultora Comercial e Engenheira de produção em transição para Desenvolvimento de Software'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
        <header className="sticky top-0 z-50 bg-white/60 backdrop-blur border-b">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">Daniella</Link>
            <nav className="space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">Sobre</Link>
              <Link href="/projects" className="hover:underline">Projetos</Link>
              <Link href="/contact" className="hover:underline">Contato</Link>
            </nav>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-10">{children}</main>

        <footer className="max-w-5xl mx-auto px-4 py-6 text-sm text-center text-gray-500">
          © {new Date().getFullYear()} Daniella • Desenvolvido com Next.js
        </footer>
      </body>
    </html>
  )
}
