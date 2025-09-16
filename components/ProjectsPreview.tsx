import React from 'react'
export default function ProjectsPreview() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Projetos em destaque</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg bg-white">
          <h3 className="font-semibold">Site Labclin</h3>
          <p className="text-sm text-gray-600">Laboratorio de analises clinicas.</p>
        </div>
        <div className="p-4 border rounded-lg bg-white">
          <h3 className="font-semibold">App Web</h3>
          <p className="text-sm text-gray-600">projeto de equipe</p>
        </div>
      </div>
    </section>
  )
}
