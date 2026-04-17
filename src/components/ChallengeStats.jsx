import { Trophy, Flame, CalendarCheck, BarChart3 } from 'lucide-react';

function ChallengeStats({ stats }) {
    const statCards = [
        {
            label: 'Completed Total',
            value: stats.completedTotal,
            icon: Trophy,
        },
        {
            label: 'Completed Today',
            value: stats.completedToday,
            icon: CalendarCheck,
        },
        {
            label: 'Current Streak',
            value: stats.currentStreak,
            icon: Flame,
        },
        {
            label: 'Longest Streak',
            value: stats.longestStreak,
            icon: BarChart3,
        },
    ];

    return (
        <section className='mt-8 rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur'>
            <h2 className='mb-4 text-2xl font-bold text-slate-900'>Challenge Stats</h2>

            <div className='grid gap-4 sm:grid-cols-2'>
                {statCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.label}
                            className='rounded-3xl bg-linear-to-br from-white to-slate-50 p-5 shadow-sm'
                        >
                            <div className='mb-3 flex items-center gap-3'>
                                <div className='rounded-2xl bg-purple-100 p-3 text-purple-700'>
                                    <Icon size={20} />
                                </div>
                                <p className='text-sm font-medium text-slate-600'>{card.label}</p>
                            </div>

                            <p className='text-3xl font-bold tracking-tight text-slate-900'>
                                {card.value}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default ChallengeStats;