import React from 'react'

export default function ContactPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4">Contato</h2>
      <p className="mb-4">Telefone: (83) 99950-5938</p>
      <p className="mb-4">Email: <a href="mailto:daniellanunnes2011@hotmail.com" className="text-blue-600 hover:underline">daniellanunnes2011@hotmail.com</a></p>

      <div className="mt-6">
        <a className="inline-block px-4 py-2 rounded bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-medium" href="/Daniella_Curriculo.pdf" download>Baixar Currículo (PDF)</a>
      </div>
    </section>
  )
}
