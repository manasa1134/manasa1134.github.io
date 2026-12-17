import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

/** Types each word in turn. Shows the full static line for reduced motion or when paused. */
export function Typewriter({ words }: { words: readonly string[] }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const fullLine = words.join(" · ");
  const word = words[index % words.length] ?? "";
  const still = reduced || paused;

  useEffect(() => {
    if (still) return;
    let delay = deleting ? 45 : 95;
    if (!deleting && length === word.length) delay = 1300;
    const timer = window.setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((value) => (value + 1) % words.length);
      } else {
        setLength((value) => value + (deleting ? -1 : 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [still, deleting, length, word, words.length]);

  return (
    <div className="flex min-h-9 items-center justify-center gap-3">
      <p className="font-display text-lg font-medium text-accent sm:text-xl">
        <span className="sr-only">{fullLine}</span>
        <span aria-hidden="true">
          {still ? (
            fullLine
          ) : (
            <>
              {word.slice(0, length)}
              <span className="caret ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-accent" />
            </>
          )}
        </span>
      </p>
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play typing animation" : "Pause typing animation"}
          className="rounded-full border border-border p-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      )}
    </div>
  );
}