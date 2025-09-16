import React from 'react'

export default function ProjectsPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Projetos</h2>
    

      <div className="grid md:grid-cols-2 gap-4">
        <article className="p-4 border rounded-lg bg-white">
          <h3 className="font-semibold text-xl">Site Labclin (Demo)</h3>
          <p className="text-sm text-gray-600 mb-2">Laboratório de análises clínicas.</p>
          <div className="flex gap-3">
            <a className="text-sm font-medium hover:underline" href="https://github.com/Daniella1697/site_labclin">GitHub</a> 
            <a className="text-sm font-medium hover:underline" href="https://site-labclin.vercel.app/">Demo</a>
          </div>
        </article>

        <article className="p-4 border rounded-lg bg-white">
          <h3 className="font-semibold text-xl">Projeto: APP WEB</h3>
          <p className="text-sm text-gray-600 mb-2">Landing page responsiva.</p>
          <div className="flex gap-3">
            <a className="text-sm font-medium hover:underline" href="https://github.com/Daniella1697/projeto-AppWeb">GitHub</a>
            <a className="text-sm font-medium hover:underline" href="#">Demo</a>
          </div>
        </article>
      </div>
    </section>
  )
}
