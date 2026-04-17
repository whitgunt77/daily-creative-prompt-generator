function ChallengeTimer({
  challengeTime,
  timeLeft,
  isChallengeActive,
  onSetChallengeTime,
  onStartChallenge,
  onResetChallenge,
}) {
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const timeOptions = [
    { label: '10 Min', value: 600 },
    { label: '30 Min', value: 1800 },
    { label: '60 Min', value: 3600 },
  ];

  return (
    <section className="mt-8 rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <h2 className="mb-3 text-2xl font-bold text-slate-900">
        Challenge Mode ⏳
      </h2>

      <p className="mb-5 text-sm leading-7 text-slate-700">
        Pick a challenge length, generate a prompt, and see what your creative brain can do under a little pressure.
      </p>

      <div className="mb-5 flex flex-wrap gap-3">
        {timeOptions.map((option) => {
          const isActive = challengeTime === option.value;

          return (
            <button
              key={option.value}
              onClick={() => onSetChallengeTime(option.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-700 shadow hover:bg-slate-100'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mb-5 rounded-3xl bg-linear-to-br from-slate-50 to-purple-50 p-6 text-center shadow-sm">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Time Remaining
        </p>
        <p className="text-4xl font-bold tracking-tight text-slate-900">
          {formatTime(timeLeft)}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={onStartChallenge}
          disabled={!challengeTime || isChallengeActive}
          className="rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Start Challenge
        </button>

        <button
          onClick={onResetChallenge}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-slate-100"
        >
          Reset
        </button>
      </div>

      {isChallengeActive && (
        <p className="mt-4 text-sm font-medium text-purple-700">
          Challenge in progress. Tiny panic, big creativity.
        </p>
      )}
    </section>
  );
}

export default ChallengeTimer;