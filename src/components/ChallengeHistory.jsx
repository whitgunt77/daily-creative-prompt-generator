function ChallengeHistory({ history }) {
    const formatDuration = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        return `${minutes} min`;
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleString();
    };

    return (
        <section className="mt-8 rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Challenge History</h2>

            {history.length === 0 ? (
                <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/80 p-8 text-center">
                    <p className="mx-auto max-w-sm text-slate-600">
                        No completed challenges yet. Finish one and your creative victories will show up here.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {history.map((entry) => (
                        <div
                            key={entry.id}
                            className="rounded-3xl bg-slate-50/90 p-4 shadow-sm"
                        >
                            <div className="mb-3 flex flex-wrap gap-2">
                                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                    {entry.category}
                                </span>
                                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                                    {entry.difficulty}
                                </span>
                                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                                    {entry.vibe}
                                </span>
                                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                                    {formatDuration(entry.duration)}
                                </span>
                            </div>

                            <p className="mb-3 text-sm leading-7 text-slate-700">
                                {entry.promptText}
                            </p>

                            <p className="text-xs font-medium text-slate-500">
                                Completed: {formatDate(entry.completedAt)}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ChallengeHistory;