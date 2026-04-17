import { Palette, Code2, PenTool, Clapperboard, Sparkles } from 'lucide-react';

const categories = [
    { label: 'Design', value: 'design', icon: Palette },
    { label: 'Coding', value: 'coding', icon: Code2 },
    { label: 'Writing', value: 'writing', icon: PenTool },
    { label: 'Content', value: 'content', icon: Clapperboard },
    { label: 'Random', value: 'random', icon: Sparkles },
];

function CategorySelector({ selectedCategory, setSelectedCategory }) {
    return (
        <div>
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Choose a category
            </h2>

            <div className="flex flex-wrap gap-3">
                {categories.map((category) => {
                    const isActive = selectedCategory === category.value;
                    const Icon = category.icon;

                    return (
                        <button
                            key={category.value}
                            onClick={() => setSelectedCategory(category.value)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                                isActive
                                    ? 'bg-slate-900 text-white shadow-md'
                                    : 'bg-white text-slate-700 shadow hover:bg-slate-100'
                            }`}
                        >
                            <Icon size={16} />
                            {category.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default CategorySelector;