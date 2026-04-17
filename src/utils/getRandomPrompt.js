export function getRandomPrompt(promptList) {
    if (!promptList || promptList.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(Math.random() * promptList.length);
    return promptList[randomIndex];
}