export function parseCSV(input: string) {
  const lines = input
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.slice(1).map((line) => {
    const [a, b] = line.split(',').map((s) => s.trim());

    return { front: a, back: b };
  });
}