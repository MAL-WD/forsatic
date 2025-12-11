import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Loader2 } from 'lucide-react'

const mockMessages = [
  { from: 'user', text: 'Je cherche une offre fibre pour une PME.' },
  {
    from: 'bot',
    text: 'Je recommande Fibre Pro 200M avec SLA et IP fixe. Souhaitez-vous les conditions et le PDF ?',
  },
  { from: 'user', text: 'Oui, envoie le PDF et un résumé des conditions.' },
  {
    from: 'bot',
    text: 'Résumé: Bande passante 200 Mbps, SLA 99.5%, IP fixe incluse, support 24/7, engagement 12 mois. Voici le PDF.',
  },
]

const quickPromptsData = {
  FR: [
    'Résumé de cette offre',
    'Conditions et restrictions',
    'Étapes NGBSS',
    'Docs PDF associés',
    'Alternatives similaires',
  ],
  EN: [
    'Summary of this offer',
    'Conditions and restrictions',
    'NGBSS Steps',
    'Associated PDF docs',
    'Similar alternatives',
  ],
  AR: [
    'ملخص العرض',
    'الشروط والقيود',
    'خطوات NGBSS',
    'وثائق PDF',
    'بدائل ممائلة',
  ]
}

function ChatPanel({ theme, language = 'FR' }) {
  const [messages, setMessages] = useState(mockMessages)
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef(null)

  const t = {
    badge: { FR: 'Chatbot IA', EN: 'AI Chatbot', AR: 'المساعد الذكي' },
    status: { FR: 'Prêt', EN: 'Ready', AR: 'جاهز' },
    generating: { FR: 'Génération...', EN: 'Generating...', AR: 'جاري التوليد...' },
    placeholder: { 
      FR: 'Posez votre question…', 
      EN: 'Ask your question…', 
      AR: 'اطرح سؤالك...' 
    }
  }

  const currentPrompts = quickPromptsData[language] || quickPromptsData['FR']
  const isRTL = language === 'AR'

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isSending])

  const handleSend = () => {
    if (!input.trim()) return
    const newMessage = { from: 'user', text: input.trim() }
    setMessages((m) => [...m, newMessage])
    setInput('')
    setIsSending(true)
    
    // Simulate dynamic response
    const responses = {
       FR: [
         "Je comprends. Voici plus de détails à ce sujet.",
         "C'est noté. J'analyse votre demande...",
         "Absolument, voici les informations pertinentes.",
         "Je vérifie les conditions pour vous."
       ],
       EN: [
         "I understand. Here are more details.",
         "Noted. Analyzing your request...",
         "Absolutely, here is the relevant info.",
         "Checking the conditions for you."
       ],
       AR: [
         "فهمت. إليك المزيد من التفاصيل.",
         "تم تدوين ذلك. جاري تحليل طلبك...",
         "بالتأكيد، إليك المعلومات ذات الصلة.",
         "جاري التحقق من الشروط لك."
       ]
    }
    const randomResponse = responses[language]?.[Math.floor(Math.random() * responses[language].length)] || responses['FR'][0]

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          from: 'bot',
          text: `${randomResponse} (Simulation: Réponse à "${newMessage.text}")`,
        },
      ])
      setIsSending(false)
    }, 1000)
  }

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto transition-colors" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex items-center justify-between mb-3 px-4 pt-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-sm bg-white/10 text-slate-500 border border-slate-200 dark:text-slate-100 dark:border-white/10">
            {t.badge[language] || t.badge['FR']}
          </span>
        </div>
        <span className="text-sm text-slate-400">{t.status[language] || t.status['FR']}</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 p-4 scroll-smooth">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: idx * 0.03 }}
            className={`max-w-[90%] text-base leading-relaxed px-4 py-3 rounded-2xl ${
              msg.from === 'user'
                ? 'ml-auto bg-brand text-white shadow-sm'
                : theme === 'dark'
                  ? 'bg-white/5 border border-white/10 text-slate-100'
                  : 'bg-slate-100 border border-slate-200 text-slate-800'
            }`}
          >
            {msg.text}
          </motion.div>
        ))}
        {isSending && (
          <div className="flex items-center gap-2 text-slate-400 text-sm px-4">
            <Loader2 className="h-4 w-4 animate-spin" /> {t.generating[language] || t.generating['FR']}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {currentPrompts.map((q) => (
            <button
              key={q}
              onClick={() => setInput(q)}
              className={`px-3 py-1.5 rounded-full text-sm border transition ${
                theme === 'dark' 
                 ? 'border-white/10 bg-white/5 hover:bg-white/10 text-slate-300'
                 : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
        
        <div className="relative">
             <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t.placeholder[language] || t.placeholder['FR']}
              className={`w-full rounded-2xl py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand/60 border shadow-sm ${
                theme === 'dark'
                  ? 'bg-white/5 border-white/10 text-slate-100 placeholder:text-slate-500'
                  : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
              }`}
              style={{ 
                  paddingLeft: isRTL ? '3rem' : '1rem', 
                  paddingRight: isRTL ? '1rem' : '3rem' 
              }}
            />
            <button
              onClick={handleSend}
              className={`absolute top-1/2 -translate-y-1/2 p-2 rounded-xl bg-brand text-white hover:opacity-90 transition ${
                  isRTL ? 'left-2' : 'right-2'
              }`}
            >
              <MessageSquare className="h-5 w-5" />
            </button>
        </div>
      </div>
    </div>
  )
}

export default ChatPanel
