export type ShufflableOption = {
  key: string;
  label: string;
  quality: string;
};

function hashSeed(seed: string) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function nextRandom(seed: number) {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function getShuffledOptions<TOption extends ShufflableOption>(options: TOption[], seed: string): TOption[] {
  const shuffled = [...options];
  let state = hashSeed(seed);

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    state = nextRandom(state);
    const targetIndex = state % (index + 1);
    [shuffled[index], shuffled[targetIndex]] = [shuffled[targetIndex], shuffled[index]];
  }

  const unchanged = shuffled.every((option, index) => option === options[index]);
  if (unchanged && shuffled.length > 1) {
    shuffled.push(shuffled.shift() as TOption);
  }

  return shuffled.map((option, index) => ({
    ...option,
    key: String.fromCharCode(65 + index),
  }));
}
