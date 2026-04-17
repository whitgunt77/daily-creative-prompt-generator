export function getDailyPrompt(promptsByCategory) {
    const allPrompts = [
        ...promptsByCategory.design,
        ...promptsByCategory.coding,
        ...promptsByCategory.writing,
        ...promptsByCategory.content,
    ];

    if (allPrompts.length === 0) return null;

    const today = new Date();
    const dateKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

    let hash = 0;

    for (let i = 0; i < dateKey.length; i++) {
        hash = dateKey.charCodeAt(i) + ((hash << 5) - hash);
    }

    const index = Math.abs(hash) % allPrompts.length;
    return allPrompts[index];
}