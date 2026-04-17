import { Cloud, Zap, Minus, Cpu, Shapes } from 'lucide-react';

const vibes = [
    { label: 'All', icon: Shapes },
    { label: 'Soft', icon: Cloud },
    { label: 'Bold', icon: Zap },
    { label: 'Minimal', icon: Minus },
    { label: 'Futuristic', icon: Cpu },
];

function VibeSelector({ selectedVibe, setSelectedVibe }) {
    return (
        <div className="mt-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Choose a vibe
            </h2>

            <div className="flex flex-wrap gap-3">
                {vibes.map((vibe) => {
                    const isActive = selectedVibe === vibe.label;
                    const Icon = vibe.icon;

                    return (
                        <button
                            key={vibe.label}
                            onClick={() => setSelectedVibe(vibe.label)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                                isActive
                                    ? 'bg-purple-600 text-white shadow-md'
                                    : 'bg-white text-slate-700 shadow hover:bg-slate-100'
                            }`}
                        >
                            <Icon size={16} />
                            {vibe.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default VibeSelector;