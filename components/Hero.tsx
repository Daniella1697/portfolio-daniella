'use client'
import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="bg-white rounded-xl p-8 mb-8 shadow-lg">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          src="/imgdani.jpeg" // Corrigido o nome e extensão
          className="w-28 h-28 rounded-full object-cover border"
        />


        <div>
          <h1 className="text-3xl font-bold">Daniella Nunes</h1>
          <p className="text-sm text-gray-600 mb-3">Consultora Comercial • Em transição para Desenvolvimento de Software</p>
          <div className="flex gap-3">
            <a className="inline-block px-4 py-2 rounded bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-medium" href="/Daniella_Curriculo.pdf" download>Baixar Currículo</a>
            <a className="inline-block px-4 py-2 rounded border" href="mailto:daniellanunnes2011@hotmail.com">Enviar E-mail</a>
            <a className="inline-block px-4 py-2 rounded border" href="https://github.com/Daniella1697" target="_blank" rel="noreferrer">GitHub</a>
            <a className="inline-block px-4 py-2 rounded border" href="https://www.linkedin.com/in/daniella-nunes-49153861" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}
