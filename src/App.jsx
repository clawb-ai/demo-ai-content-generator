import { useState, useRef } from 'react'

const CONTENT_TYPES = [
  { id: 'blog', label: 'Blog Post', icon: '\u{1F4DD}', color: 'from-violet-500 to-purple-600' },
  { id: 'tweet', label: 'Tweet Thread', icon: '\u{1F426}', color: 'from-blue-500 to-cyan-500' },
  { id: 'email', label: 'Email Copy', icon: '\u{2709}\u{FE0F}', color: 'from-emerald-500 to-teal-500' },
  { id: 'product', label: 'Product Description', icon: '\u{1F6CD}\u{FE0F}', color: 'from-amber-500 to-orange-500' },
]

const SIMULATED = {
  blog: (t) => `# ${t}: A Complete Guide\n\nIn today's rapidly evolving landscape, understanding ${t.toLowerCase()} has become essential for professionals and enthusiasts alike.\n\n## Why ${t} Matters\n\nThe significance of ${t.toLowerCase()} cannot be overstated. Recent studies show that organizations embracing this concept see a 47% improvement in outcomes.\n\n## Key Takeaways\n\n- **Start small**: Begin with foundational concepts before diving deep\n- **Stay consistent**: Regular engagement yields compounding results\n- **Measure everything**: Data-driven decisions outperform intuition\n- **Collaborate**: The best insights come from diverse perspectives\n\n## Getting Started\n\nThe journey into ${t.toLowerCase()} begins with a single step. Whether you're a beginner or looking to deepen your expertise, the principles outlined above will serve as your roadmap.\n\n*Ready to transform your approach? The time to start is now.*`,

  tweet: (t) => `\u{1F9F5} Thread: Everything you need to know about ${t}\n\n1/ Let's talk about ${t.toLowerCase()}. Most people get this completely wrong. Here's what actually works \u{1F447}\n\n2/ The biggest misconception? That you need years of experience. Truth: you need the RIGHT framework + consistent execution.\n\n3/ Here are the 3 pillars:\n\u{2022} Deep understanding of fundamentals\n\u{2022} Practical application over theory\n\u{2022} Community-driven learning\n\n4/ The data backs this up: top performers in ${t.toLowerCase()} spend 70% of their time on practice, not theory.\n\n5/ My #1 tip? Start building in public. Share your progress. The feedback loop accelerates everything.\n\n6/ If this helped, repost \u{1F504} and follow for more insights on ${t.toLowerCase()}.\n\nThat's a wrap! \u{1F680}`,

  email: (t) => `Subject: Transform Your Approach to ${t}\n\nHi [First Name],\n\nI noticed you've been exploring ${t.toLowerCase()} \u2014 and I wanted to share something that might change your perspective entirely.\n\nOver the past 6 months, we've helped 200+ professionals master ${t.toLowerCase()}, resulting in:\n\n\u2713 3x faster implementation times\n\u2713 62% reduction in common mistakes\n\u2713 Measurably better outcomes across the board\n\nThe secret? It's not about working harder. It's about having the right system.\n\nI'd love to show you exactly how it works \u2014 no strings attached.\n\nWould you be open to a quick 15-minute call this week?\n\nBest regards,\n[Your Name]\n\nP.S. \u2014 Our next cohort starts Monday. Early members get lifetime access to all updates.`,

  product: (t) => `\u2728 Introducing: The Ultimate ${t} Solution\n\nTired of settling for mediocre results? Meet the tool that's redefining what's possible in ${t.toLowerCase()}.\n\n\u{1F3AF} WHAT IT DOES\nOur AI-powered platform analyzes, optimizes, and delivers exceptional ${t.toLowerCase()} outcomes in minutes \u2014 not days.\n\n\u{1F4A1} KEY FEATURES\n\u2022 Smart Analysis Engine \u2014 Processes data 10x faster than traditional methods\n\u2022 One-Click Optimization \u2014 No technical expertise required\n\u2022 Real-Time Insights \u2014 Watch improvements happen live\n\u2022 Team Collaboration \u2014 Share and iterate seamlessly\n\n\u{1F4CA} THE NUMBERS\n\u2022 10,000+ active users\n\u2022 4.9/5 average rating\n\u2022 99.9% uptime guarantee\n\n\u{1F4B0} PRICING\nStarts at just $29/month. Cancel anytime.\n\n\u{1F680} Try it free for 14 days \u2014 no credit card required.\n\n"This changed everything for our team." \u2014 Sarah K., Product Lead at TechCorp`,
}

function App() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [copied, setCopied] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const resultRef = useRef(null)

  const generate = (type) => {
    if (!prompt.trim()) return
    setLoading(true)
    setResult(null)
    setCopied(false)
    const delay = 1500 + Math.random() * 1500
    setTimeout(() => {
      const content = SIMULATED[type](prompt.trim())
      const entry = { type, prompt: prompt.trim(), content, time: new Date().toLocaleTimeString() }
      setResult(entry)
      setHistory(prev => [entry, ...prev])
      setLoading(false)
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }, delay)
  }

  const copyToClipboard = () => {
    if (!result) return
    navigator.clipboard.writeText(result.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const loadFromHistory = (entry) => {
    setResult(entry)
    setPrompt(entry.prompt)
    setSidebarOpen(false)
    setCopied(false)
  }

  const typeInfo = result ? CONTENT_TYPES.find(t => t.id === result.type) : null

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gray-900/80 backdrop-blur-xl border-r border-violet-500/10 flex flex-col transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-violet-500/10">
          <h2 className="text-sm font-semibold text-violet-400 uppercase tracking-wider">History</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {history.length === 0 && (
            <p className="text-gray-600 text-sm text-center mt-8">No generations yet</p>
          )}
          {history.map((entry, i) => {
            const info = CONTENT_TYPES.find(t => t.id === entry.type)
            return (
              <button key={i} onClick={() => loadFromHistory(entry)}
                className="w-full text-left p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 border border-transparent hover:border-violet-500/20 transition-all duration-200 group">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{info?.icon}</span>
                  <span className="text-xs font-medium text-violet-400">{info?.label}</span>
                  <span className="text-xs text-gray-600 ml-auto">{entry.time}</span>
                </div>
                <p className="text-xs text-gray-400 truncate group-hover:text-gray-300">{entry.prompt}</p>
              </button>
            )
          })}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="border-b border-violet-500/10 bg-gray-950/80 backdrop-blur-xl sticky top-0 z-30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-gray-400 hover:text-violet-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-lg font-bold shadow-lg shadow-violet-500/25">AI</div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Content Generator</h1>
                <p className="text-xs text-gray-500">AI-powered content creation</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
          {/* Input */}
          <div className="space-y-4">
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Enter your topic or prompt... (e.g., 'Artificial Intelligence in Healthcare')"
              rows={3}
              className="w-full bg-gray-900/60 border border-gray-800 hover:border-violet-500/30 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-600 resize-none transition-all duration-200 outline-none"
            />

            {/* Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CONTENT_TYPES.map(type => (
                <button key={type.id} onClick={() => generate(type.id)} disabled={loading || !prompt.trim()}
                  className={`relative overflow-hidden px-4 py-3 rounded-xl font-medium text-sm bg-gradient-to-r ${type.color} text-white shadow-lg disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 hover:shadow-xl`}>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span>{type.icon}</span>
                    <span className="hidden sm:inline">{type.label}</span>
                    <span className="sm:hidden">{type.label.split(' ')[0]}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="space-y-3 fade-up">
              <div className="h-4 bg-gray-800 rounded-full shimmer" />
              <div className="h-4 bg-gray-800 rounded-full shimmer w-5/6" />
              <div className="h-4 bg-gray-800 rounded-full shimmer w-4/6" />
              <div className="h-4 bg-gray-800 rounded-full shimmer w-5/6" />
              <div className="h-4 bg-gray-800 rounded-full shimmer w-3/6" />
              <p className="text-center text-sm text-violet-400 animate-pulse mt-4">Generating content...</p>
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <div ref={resultRef} className="fade-up">
              <div className="rounded-2xl border border-violet-500/20 bg-gray-900/60 backdrop-blur overflow-hidden shadow-xl shadow-violet-500/5">
                <div className="flex items-center justify-between px-5 py-3 border-b border-violet-500/10 bg-gray-900/40">
                  <div className="flex items-center gap-2">
                    <span>{typeInfo?.icon}</span>
                    <span className={`text-sm font-semibold bg-gradient-to-r ${typeInfo?.color} bg-clip-text text-transparent`}>{typeInfo?.label}</span>
                  </div>
                  <button onClick={copyToClipboard}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-200'}`}>
                    {copied ? (
                      <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Copied!</>
                    ) : (
                      <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg> Copy</>
                    )}
                  </button>
                </div>
                <div className="p-5">
                  <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed font-sans">{result.content}</pre>
                </div>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!result && !loading && (
            <div className="text-center py-16 space-y-4">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/10 flex items-center justify-center text-4xl">✨</div>
              <h3 className="text-lg font-semibold text-gray-400">Ready to create</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">Enter a topic above and choose a content type to generate stunning AI-powered content instantly.</p>
            </div>
          )}
        </div>

        <footer className="border-t border-violet-500/10 py-4 text-center text-xs text-gray-700">
          Built by <span className="text-violet-500">Clawb AI</span> · Simulated Generation Demo
        </footer>
      </main>
    </div>
  )
}

export default App