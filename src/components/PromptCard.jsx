import { Copy, Bookmark, RefreshCw } from 'lucide-react';

function PromptCard({ prompt, onCopy, onSave, onRemix }) {
  return (
    <section className="rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <h2 className="mb-4 text-2xl font-bold text-slate-900">Current Prompt</h2>

      {!prompt ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-250 bg-slate-50/80 p-10 text-center">
          <p className="mx-auto max-w-md text-slate-600">
            No prompt yet. Click <span className="font-semibold text-slate-900">Generate Prompt</span> to spark your next idea.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-linear-to-br from-white via-slate-50 to-purple-50/40 p-6 shadow-sm transition hover:shadow-md">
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

          <p className="mb-6 text-lg leading-8 text-slate-800">
            {prompt.text}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onCopy}
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-slate-800"
            >
              <Copy size={16} />
              Copy Prompt
            </button>

            <button
              onClick={onSave}
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-slate-100"
            >
              <Bookmark size={16} />
              Save Prompt
            </button>

            <button
              onClick={onRemix}
              className="rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-purple-700"
            >
              <RefreshCw size={16} />
              Remix Prompt
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default PromptCard;