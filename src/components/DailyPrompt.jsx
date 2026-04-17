function DailyPrompt({ prompt, onUsePrompt }) {
  if (!prompt) return null;

  return (
    <section className="mb-8 rounded-[30px] bg-linear-to-r from-purple-500 via-pink-500 to-blue-500 p-px shadow-[0_24px_80px_rgba(168,85,247,0.25)]">
      <div className="rounded-[30px] bg-white/95 p-6 backdrop-blur">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-700">
              Daily Prompt
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Today&apos;s Featured Creative Challenge
            </h2>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700">
            {prompt.category}
          </span>
          <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-700">
            {prompt.difficulty}
          </span>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {prompt.vibe}
          </span>
        </div>

        <p className="mb-6 max-w-3xl text-lg leading-8 text-slate-800">
          {prompt.text}
        </p>

        <button
          onClick={() => onUsePrompt(prompt)}
          className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-slate-800"
        >
          Use This Prompt
        </button>
      </div>
    </section>
  );
}

export default DailyPrompt;