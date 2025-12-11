import { useState, useMemo } from 'react'
import { Upload, Download, MessageSquare } from 'lucide-react'

function JsonConsole() {
  const [inputJson, setInputJson] = useState(
    `{
  "equipe": "IA_Team",
  "question": {
    "categorie_01": {
      "1": "Donnez une description du projet",
      "2": "Quelles sont les technologies utilisées ?"
    }
  }
}`
  )
  const [outputJson, setOutputJson] = useState(
    `{
  "equipe": "IA_Team",
  "reponses": {
    "Offre_01": {
      "1": "Le projet vise à développer une solution innovante…",
      "2": "Les technologies utilisées incluent Python, FastAPI, et un modèle IA…"
    }
  }
}`
  )

  const prettyInput = useMemo(() => inputJson, [inputJson])
  const prettyOutput = useMemo(() => outputJson, [outputJson])

  const sendMock = () => {
    setOutputJson(
      `{
  "equipe": "IA_Team",
  "reponses": {
    "Fibre Pro 200M": {
      "1": "Réponse simulée: résumé de l'offre Fibre Pro 200M.",
      "2": "Technologies front: React, Tailwind, Framer Motion, React Router."
    }
  }
}`
    )
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-surface/70 backdrop-blur-lg shadow-glow p-5 space-y-4">
      <div className="flex items-center gap-2 text-white">
        <Upload className="h-5 w-5" />
        <div>
          <div className="text-lg font-semibold">Pipeline JSON (mock)</div>
          <div className="text-sm text-slate-300">
            Envoi du JSON conforme au format d&apos;évaluation.
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Entrée (questions)</label>
          <textarea
            value={prettyInput}
            onChange={(e) => setInputJson(e.target.value)}
            className="min-h-[320px] w-full rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-100 p-3 font-mono"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Sortie (réponses)</label>
          <textarea
            value={prettyOutput}
            readOnly
            className="min-h-[320px] w-full rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-100 p-3 font-mono"
          />
          <div className="flex gap-2">
            <button
              onClick={sendMock}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand text-white shadow-glow text-sm"
            >
              <MessageSquare className="h-4 w-4" />
              Envoyer (mock)
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-slate-200 text-sm">
              <Download className="h-4 w-4" />
              Télécharger JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JsonConsole
