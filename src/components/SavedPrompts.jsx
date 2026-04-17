import { useMemo, useState } from 'react';

function SavedPrompts({ savedPrompts, onRemove, onClearAll }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedVibe, setSelectedVibe] = useState('All');

  const categories = ['All', 'Design', 'Coding', 'Writing', 'Content'];
  const vibes = ['All', 'Soft', 'Bold', 'Minimal', 'Futuristic'];

  const filteredPrompts = useMemo(() => {
    return savedPrompts.filter((prompt) => {
      const matchesSearch = prompt.text
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || prompt.category === selectedCategory;

      const matchesVibe =
        selectedVibe === 'All' || prompt.vibe === selectedVibe;

      return matchesSearch && matchesCategory && matchesVibe;
    });
  }, [savedPrompts, searchTerm, selectedCategory, selectedVibe]);

  return (
    <section className="rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <div className='flex items-center gap-3'>
          <h2 className='text-2xl font-bold text-slate-900'>Saved Prompts</h2>
          <span className='rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600'>
            {filteredPrompts.length} shown
          </span>
        </div>

        {savedPrompts.length > 0 && (
          <button
            onClick={onClearAll}
            className='rounded-full bg-red-100 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200'
          >
            Clear All
          </button>
        )}
      </div>

      <div className="mb-5 space-y-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search saved prompts..."
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-200"
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <label htmlFor='category-select' className='text-[10px] ml-0.5'>
            Category
          </label>
          <select
            id='category-select'
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-200"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <label htmlFor='vibe-select' className='text-[10px] ml-0.5'>
            Vibe
          </label>
          <select
            value={selectedVibe}
            onChange={(event) => setSelectedVibe(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-200"
          >
            {vibes.map((vibe) => (
              <option key={vibe} value={vibe}>
                {vibe}
              </option>
            ))}
          </select>
        </div>
      </div>

      {savedPrompts.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/80 p-8 text-center">
          <p className="mx-auto max-w-sm text-slate-600">
            No saved prompts yet. Save one you love and it’ll live here rent-free.
          </p>
        </div>
      ) : filteredPrompts.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/80 p-8 text-center">
          <p className="mx-auto max-w-sm text-slate-600">
            No saved prompts match your current search or filters.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPrompts.map((prompt) => (
            <div
              key={prompt.id}
              className="rounded-3xl bg-slate-50/90 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  {prompt.category}
                </span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                  {prompt.difficulty}
                </span>
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                  {prompt.vibe}
                </span>
              </div>

              <p className="mb-4 text-sm leading-7 text-slate-700">
                {prompt.text}
              </p>

              <button
                onClick={() => onRemove(prompt.id)}
                className="rounded-full bg-red-100 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default SavedPrompts;