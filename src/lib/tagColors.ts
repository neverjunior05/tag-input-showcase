// Deterministic, stable color assignment for tags based on their text hash.
// Using explicit Tailwind class strings so the JIT compiler keeps them.

export interface TagColor {
  name: string;
  chip: string; // base chip styling (background, text, border)
  ring: string; // focus / selection ring accent
  dot: string; // small accent dot
  glow: string; // soft radial glow used in the showcase
}

export const TAG_COLORS: TagColor[] = [
  {
    name: "rose",
    chip: "bg-rose-100 text-rose-700 border-rose-200",
    ring: "ring-rose-400/40",
    dot: "bg-rose-500",
    glow: "bg-rose-400/20",
  },
  {
    name: "orange",
    chip: "bg-orange-100 text-orange-700 border-orange-200",
    ring: "ring-orange-400/40",
    dot: "bg-orange-500",
    glow: "bg-orange-400/20",
  },
  {
    name: "amber",
    chip: "bg-amber-100 text-amber-700 border-amber-200",
    ring: "ring-amber-400/40",
    dot: "bg-amber-500",
    glow: "bg-amber-400/20",
  },
  {
    name: "emerald",
    chip: "bg-emerald-100 text-emerald-700 border-emerald-200",
    ring: "ring-emerald-400/40",
    dot: "bg-emerald-500",
    glow: "bg-emerald-400/20",
  },
  {
    name: "teal",
    chip: "bg-teal-100 text-teal-700 border-teal-200",
    ring: "ring-teal-400/40",
    dot: "bg-teal-500",
    glow: "bg-teal-400/20",
  },
  {
    name: "sky",
    chip: "bg-sky-100 text-sky-700 border-sky-200",
    ring: "ring-sky-400/40",
    dot: "bg-sky-500",
    glow: "bg-sky-400/20",
  },
  {
    name: "indigo",
    chip: "bg-indigo-100 text-indigo-700 border-indigo-200",
    ring: "ring-indigo-400/40",
    dot: "bg-indigo-500",
    glow: "bg-indigo-400/20",
  },
  {
    name: "violet",
    chip: "bg-violet-100 text-violet-700 border-violet-200",
    ring: "ring-violet-400/40",
    dot: "bg-violet-500",
    glow: "bg-violet-400/20",
  },
  {
    name: "fuchsia",
    chip: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200",
    ring: "ring-fuchsia-400/40",
    dot: "bg-fuchsia-500",
    glow: "bg-fuchsia-400/20",
  },
  {
    name: "pink",
    chip: "bg-pink-100 text-pink-700 border-pink-200",
    ring: "ring-pink-400/40",
    dot: "bg-pink-500",
    glow: "bg-pink-400/20",
  },
];

// Stable string hash (djb2) so a tag always maps to the same color.
function hashString(value: string): number {
  let hash = 5381;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 33) ^ value.charCodeAt(i);
  }
  return Math.abs(hash);
}

export function colorForTag(label: string): TagColor {
  const index = hashString(label.toLowerCase()) % TAG_COLORS.length;
  return TAG_COLORS[index];
}
