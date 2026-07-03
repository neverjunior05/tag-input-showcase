# Taggy — Tag Input Showcase

A delightful, accessible, keyboard-first **tag input** component built with **React 19**, **Vite 7**, and **Tailwind CSS v4**. This project is an interactive showcase demonstrating chip creation, backspace deletion, autocomplete, duplicate prevention, and vivid, deterministic color-coded tags.

## Features

| Feature | Description |
| --- | --- |
| **Chip creation** | Type and press `Enter`, or use a separator (`comma`, `;`, `、`) to create a chip. Paste a comma-separated list and each value becomes its own tag. |
| **Backspace deletion** | With an empty field, `Backspace` removes the last chip instantly. Every chip also has an `×` button to remove it from anywhere. |
| **Smart autocomplete** | A filtered dropdown surfaces up to 6 matching suggestions as you type. Navigate with `↑` / `↓` and accept with `Enter`. Closes on outside click or `Escape`. |
| **Duplicate prevention** | Duplicate tags (case-insensitive) are blocked. The field pulses rose and a gentle hint appears so you never end up with repeats. |
| **Colorful tag styling** | Each tag gets a deterministic pastel color derived from its text (stable via a string hash), so a label always looks the same and the palette stays balanced. |
| **Limits & a11y** | Set a `maxTags` cap that stops new input. Everything is reachable by keyboard and wrapped with screen-reader labels. |

## Getting started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# build for production
npm run build

# preview the production build
npm run preview
```

## Project structure

```
.
├── index.html                 # App shell + page title
└── src/
    ├── App.tsx                # Showcase page (hero, features, variations)
    ├── index.css              # Tailwind entry + custom chip-pop animation
    ├── components/
    │   └── TagInput.tsx       # The reusable, controlled tag input component
    ├── lib/
    │   └── tagColors.ts       # Tag color palette + stable hash → color mapping
    └── utils/
        └── cn.ts              # clsx + tailwind-merge class helper
```

## Using the `TagInput` component

`TagInput` is a **controlled** component, so you own the tag list and respond to changes.

```tsx
import { useState } from "react";
import { TagInput } from "./components/TagInput";

const SUGGESTIONS = ["React", "Tailwind CSS", "TypeScript", "Vite"];

export default function Example() {
  const [tags, setTags] = useState<string[]>(["React"]);

  return (
    <TagInput
      value={tags}
      onChange={setTags}
      suggestions={SUGGESTIONS}
      placeholder="Type a tag and press Enter…"
      maxTags={10}
      label="Add a technology tag"
      showStatus
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | The controlled list of tag labels. |
| `onChange` | `(next: string[]) => void` | — | Called whenever the tag list should change. |
| `suggestions` | `string[]` | `[]` | Autocomplete options shown as you type. |
| `placeholder` | `string` | `"Type a tag and press Enter…"` | Placeholder text shown when empty. |
| `maxTags` | `number` | `Infinity` | Maximum number of tags; input is disabled at the cap. |
| `label` | `string` | `"Tag input"` | Accessible label for the input. |
| `showStatus` | `boolean` | `true` | Shows the live count / clear-all / keyboard hint row. |

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Enter` | Add the current draft, or accept the highlighted suggestion |
| `,` `;` `、` | Add the current draft (also splits pasted lists) |
| `Backspace` | Remove the last chip when the input is empty |
| `↑` / `↓` | Move through autocomplete suggestions |
| `Escape` | Clear the draft and close the dropdown |

## How the colors work

`src/lib/tagColors.ts` defines a curated palette of 10 pastel themes (each with explicit Tailwind classes so the JIT compiler keeps them). A small **djb2 string hash** maps each tag label to a stable color, so the same label always renders with the same theme — making large tag sets feel cohesive and readable.

## Tech stack

- **React 19** + **TypeScript** for the UI and component API.
- **Vite 7** for fast dev/build, bundled to a single file via `vite-plugin-singlefile`.
- **Tailwind CSS v4** (`@tailwindcss/vite`) with a custom `chip-pop` enter animation.
- `clsx` + `tailwind-merge` for conflict-free class composition.
