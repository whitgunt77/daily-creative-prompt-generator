const remixAddOns = {
  Soft: [
    'with dreamy pastel visuals',
    'in a cozy handwritten style',
    'with warm, calming details',
    'inspired by soft sunset colors',
  ],
  Bold: [
    'with dramatic high-contrast visuals',
    'aimed at a high-energy audience',
    'with loud, attention-grabbing design choices',
    'with an edgy modern twist',
  ],
  Minimal: [
    'using a clean and stripped-down style',
    'with lots of white space and clarity',
    'focused on simplicity and restraint',
    'with a sleek editorial look',
  ],
  Futuristic: [
    'with a sci-fi inspired interface',
    'set in a high-tech future world',
    'with neon accents and digital textures',
    'imagined for the year 2125',
  ],
};

function getRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function remixPrompt(prompt) {
  if (!prompt) return null;

  const vibeOptions = remixAddOns[prompt.vibe] || [
    'with a fresh creative twist',
    'from a totally unexpected angle',
  ];

  const remixPhrase = getRandomItem(vibeOptions);

  return {
    ...prompt,
    id: Date.now(),
    text: `${prompt.text.slice(0, -1)} ${remixPhrase}.`,
  };
}