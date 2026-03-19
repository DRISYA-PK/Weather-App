import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Weather App</h1>
          <p className="text-slate-300">
            React + TypeScript + Tailwind is set up. Edit{' '}
            <code className="rounded bg-slate-800 px-2 py-1">src/App.tsx</code>.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              className="rounded-lg bg-indigo-500 px-4 py-2 font-medium text-white hover:bg-indigo-400 active:bg-indigo-600"
              onClick={() => setCount((c) => c + 1)}
              type="button"
            >
              Count: {count}
            </button>
            <button
              className="rounded-lg border border-slate-700 px-4 py-2 text-slate-200 hover:bg-slate-800"
              onClick={() => setCount(0)}
              type="button"
            >
              Reset
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
