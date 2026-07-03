import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { colorForTag } from "../lib/tagColors";

export interface TagInputProps {
  /** Controlled list of tag labels. */
  value: string[];
  /** Called whenever the tag list should change. */
  onChange: (next: string[]) => void;
  /** Available autocomplete suggestions. */
  suggestions?: string[];
  placeholder?: string;
  maxTags?: number;
  /** Unique id used to label the input for accessibility. */
  label?: string;
  /** Show a live status row (counts, duplicates, max). */
  showStatus?: boolean;
}

const SEPARATORS = [",", "，", ";", "、"];

export function TagInput({
  value,
  onChange,
  suggestions = [],
  placeholder = "Type a tag and press Enter…",
  maxTags = Infinity,
  label = "Tag input",
  showStatus = true,
}: TagInputProps) {
  const [draft, setDraft] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [justDuplicate, setJustDuplicate] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const lowerValue = useMemo(
    () => value.map((v) => v.toLowerCase()),
    [value],
  );

  const filteredSuggestions = useMemo(() => {
    const query = draft.trim().toLowerCase();
    return suggestions
      .filter((s) => !lowerValue.includes(s.toLowerCase()))
      .filter((s) => (query ? s.toLowerCase().includes(query) : true))
      .slice(0, 6);
  }, [suggestions, lowerValue, draft]);

  const atMax = value.length >= maxTags;

  // Close the suggestion dropdown when clicking outside.
  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function addTag(raw: string) {
    const labelText = raw.trim();
    if (!labelText) return;
    if (atMax) return;

    const exists = lowerValue.includes(labelText.toLowerCase());
    if (exists) {
      flashDuplicate();
      return;
    }

    onChange([...value, labelText]);
    setDraft("");
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  function removeTag(index: number) {
    onChange(value.filter((_, i) => i !== index));
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  function flashDuplicate() {
    setJustDuplicate(true);
    window.setTimeout(() => setJustDuplicate(false), 650);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0 && filteredSuggestions[activeIndex]) {
        addTag(filteredSuggestions[activeIndex]);
      } else {
        addTag(draft);
      }
      return;
    }

    if (event.key === "Backspace" && draft === "" && value.length > 0) {
      removeTag(value.length - 1);
      return;
    }

    if (event.key === "ArrowDown") {
      if (filteredSuggestions.length === 0) return;
      event.preventDefault();
      setActiveIndex((i) =>
        i + 1 >= filteredSuggestions.length ? 0 : i + 1,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      if (filteredSuggestions.length === 0) return;
      event.preventDefault();
      setActiveIndex((i) =>
        i - 1 < 0 ? filteredSuggestions.length - 1 : i - 1,
      );
      return;
    }

    if (event.key === "Escape") {
      setActiveIndex(-1);
      setDraft("");
    }
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    // Support pasting / typing comma-separated lists.
    const hitSeparator = SEPARATORS.find((sep) => text.endsWith(sep));
    if (hitSeparator) {
      const parts = text.split(new RegExp(`[${SEPARATORS.join("")}]`));
      const last = parts.pop() ?? "";
      parts.forEach((part) => addTag(part));
      setDraft(last);
      setActiveIndex(-1);
      return;
    }
    setDraft(text);
  }

  const showDropdown = activeIndex >= 0 || draft.trim().length > 0;

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className={cn(
          "group relative flex flex-wrap items-center gap-2 rounded-2xl border bg-white/90 p-3 shadow-sm backdrop-blur transition",
          "border-slate-200 hover:border-slate-300",
          "focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-400/15",
          justDuplicate &&
            "border-rose-300 ring-4 ring-rose-400/20 animate-pulse",
        )}
        onClick={() => inputRef.current?.focus()}
      >
        {value.map((tag, index) => {
          const color = colorForTag(tag);
          const isLast = index === value.length - 1;
          return (
            <span
              key={`${tag}-${index}`}
              className={cn(
                "inline-flex animate-chip-pop items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium shadow-sm transition",
                color.chip,
                isLast && "ring-2 ring-offset-1",
                isLast && color.ring,
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", color.dot)} />
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(index);
                }}
                className="-mr-1 ml-0.5 grid h-4 w-4 place-items-center rounded-full text-current/70 transition hover:bg-black/10 hover:text-current"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </span>
          );
        })}

        <input
          ref={inputRef}
          type="text"
          role="textbox"
          aria-label={label}
          value={draft}
          disabled={atMax}
          placeholder={atMax ? "Tag limit reached" : value.length === 0 ? placeholder : ""}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setActiveIndex(filteredSuggestions.length ? 0 : -1)}
          className="min-w-[8rem] flex-1 bg-transparent px-1 py-1 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed"
        />

        {/* Autocomplete dropdown */}
        {showDropdown && filteredSuggestions.length > 0 && (
          <ul className="absolute left-2 right-2 top-full z-20 mt-2 max-h-60 overflow-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/5">
            {filteredSuggestions.map((s, index) => {
              const color = colorForTag(s);
              const active = index === activeIndex;
              return (
                <li key={s}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => addTag(s)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition",
                      active ? "bg-slate-100" : "hover:bg-slate-50",
                    )}
                  >
                    <span className={cn("h-2 w-2 rounded-full", color.dot)} />
                    <span className="flex-1 font-medium text-slate-700">
                      {s}
                    </span>
                    {active && (
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        Enter
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {justDuplicate && (
        <p className="mt-2 text-sm font-medium text-rose-500">
          That tag is already added.
        </p>
      )}

      {showStatus && (
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
          <span>
            {value.length}
            {maxTags !== Infinity ? ` / ${maxTags}` : ""} tags
          </span>
          {value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="font-medium text-slate-400 underline-offset-2 transition hover:text-slate-600 hover:underline"
            >
              Clear all
            </button>
          )}
          <span className="ml-auto hidden sm:inline">
            Press <Kbd>Enter</Kbd> to add · <Kbd>Backspace</Kbd> to delete last
          </span>
        </div>
      )}
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-block rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 shadow-sm">
      {children}
    </kbd>
  );
}
