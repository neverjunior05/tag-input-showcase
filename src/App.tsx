import { useState } from "react";
import { TagInput } from "./components/TagInput";
import { TAG_COLORS } from "./lib/tagColors";

const TECH_SUGGESTIONS = [
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "GraphQL",
  "Rust",
  "Go",
  "Vite",
  "Next.js",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Kubernetes",
  "WebAssembly",
  "Three.js",
];

const INTEREST_SUGGESTIONS = [
  "Photography",
  "Hiking",
  "Jazz",
  "Climbing",
  "Coffee",
  "Surfing",
  "Painting",
  "Cycling",
  "Cooking",
  "Reading",
  "Gardening",
  "Travel",
];

const FEATURES = [
  {
    title: "Chip creation",
    desc: "Type and hit Enter (or comma) to mint a rounded chip. Paste a comma-separated list and every value becomes its own tag.",
    icon: (
      <path d="M12 5v14M5 12h14" />
    ),
    accent: "from-indigo-500 to-violet-600",
  },
  {
    title: "Backspace deletion",
    desc: "With an empty field, Backspace removes the last chip in one keystroke. Each chip also has a quick × button to remove it anywhere.",
    icon: (
      <path d="M21 5H8.5a2 2 0 0 0-1.7.97L3 12l3.8 6.03A2 2 0 0 0 8.5 19H21M16 9l-5 6M11 9l5 6" />
    ),
    accent: "from-rose-500 to-pink-600",
  },
  {
    title: "Smart autocomplete",
    desc: "A filtered dropdown surfaces matching suggestions as you type. Navigate with ↑/↓ and accept with Enter for a fast, friction-free flow.",
    icon: (
      <path d="M4 6h16M4 12h10M4 18h7M19 12l-3 3 3 3" />
    ),
    accent: "from-sky-500 to-cyan-600",
  },
  {
    title: "Duplicate prevention",
    desc: "Identical tags are blocked case-insensitively. The field pulses rose and a gentle hint appears so you never end up with repeats.",
    icon: (
      <path d="M3 7v6h6M21 17v-6h-6M21 7l-5 5-3-3-4 4M3 17l5-5" />
    ),
    accent: "from-amber-500 to-orange-600",
  },
  {
    title: "Colorful tag styling",
    desc: "Every tag gets a deterministic pastel color derived from its text, so a label always looks the same and the palette stays balanced.",
    icon: (
      <path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5 0-.4-.2-.7-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.5-9-7.5Z" />
    ),
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Limits & keyboard-first",
    desc: "Set a max tag count and the field stops accepting new chips. Everything is reachable by keyboard and wrapped with screen-reader labels.",
    icon: (
      <path d="M4 5h16v4H4zM4 11h10v3H4zM4 17h16v2H4z" />
    ),
    accent: "from-fuchsia-500 to-purple-600",
  },
];

export default function App() {
  const [heroTags, setHeroTags] = useState<string[]>([
    "React",
    "Tailwind CSS",
    "TypeScript",
  ]);
  const [skillTags, setSkillTags] = useState<string[]>([
    "Photography",
    "Climbing",
  ]);
  const [limitedTags, setLimitedTags] = useState<string[]>(["Go", "Rust"]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-rose-300/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col px-5 py-8 sm:px-8">
        {/* Nav */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-200">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.59 13.41 13.42 20.6a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
                <circle cx={7} cy={7} r={1.5} fill="currentColor" stroke="none" />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Taggy
            </span>
          </div>
          <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-500 backdrop-blur">
            Tag Input Component
          </span>
        </header>

        {/* Hero */}
        <section className="mt-12 sm:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              Interactive showcase
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              A delightful{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-rose-500 bg-clip-text text-transparent">
                tag input
              </span>{" "}
              that just works.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-500">
              Chip creation, backspace deletion, autocomplete, duplicate
              prevention, and vivid color-coded tags — all in one accessible,
              keyboard-first component.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-xl">
            <div className="relative rounded-[1.75rem] border border-white bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-700">
                  Technologies
                </h2>
                <div className="flex -space-x-1.5">
                  {TAG_COLORS.slice(0, 6).map((c) => (
                    <span
                      key={c.name}
                      className={`h-2.5 w-2.5 rounded-full ${c.dot} ring-2 ring-white`}
                    />
                  ))}
                </div>
              </div>
              <TagInput
                value={heroTags}
                onChange={setHeroTags}
                suggestions={TECH_SUGGESTIONS}
                label="Add a technology tag"
              />
              <div className="mt-5 flex flex-wrap gap-2">
                {TECH_SUGGESTIONS.slice(0, 8).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      const exists = heroTags
                        .map((t) => t.toLowerCase())
                        .includes(s.toLowerCase());
                      if (!exists) setHeroTags([...heroTags, s]);
                    }}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500 transition hover:border-slate-300 hover:bg-white hover:text-slate-700"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mt-20">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Everything a tag input needs
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
              Six building blocks that make tagging feel fast, forgiving, and
              fun.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <div
                  className={`mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${f.accent} text-white shadow-md`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {f.icon}
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-slate-800">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Variations */}
        <section className="mt-20">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Drop it anywhere
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
              Same component, different contexts. Try the interests field and a
              capped example below.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Your interests
              </h3>
              <TagInput
                value={skillTags}
                onChange={setSkillTags}
                suggestions={INTEREST_SUGGESTIONS}
                placeholder="What do you love?"
                label="Add an interest"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Top picks (max 4)
              </h3>
              <TagInput
                value={limitedTags}
                onChange={setLimitedTags}
                suggestions={TECH_SUGGESTIONS}
                maxTags={4}
                placeholder="Choose up to four"
                label="Add a top pick"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-slate-200 py-8 text-center text-sm text-slate-400">
          Built with React, Vite &amp; Tailwind CSS · Try typing, pasting, and
          deleting.
        </footer>
      </div>
    </div>
  );
}
