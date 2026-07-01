import { useEffect, useRef, useState } from "react";

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";

function randomChar(): string {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

interface ScrambleInProps {
  text: string;
  delay: number;
  triggered: boolean;
  className?: string;
}

export default function ScrambleIn({
  text,
  delay,
  triggered,
  className,
}: ScrambleInProps) {
  const [display, setDisplay] = useState<string>("");
  const [started, setStarted] = useState(false);
  const cursorRef = useRef(0);
  const startTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!triggered) return;

    startTimeout.current = setTimeout(() => {
      setStarted(true);
      cursorRef.current = 0;

      interval.current = setInterval(() => {
        cursorRef.current += 0.5;
        const cursor = Math.floor(cursorRef.current);

        const next = text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < cursor) return ch;
            if (i < cursor + 3) return randomChar();
            return "";
          })
          .join("");

        setDisplay(next);

        if (cursor >= text.length) {
          if (interval.current) clearInterval(interval.current);
        }
      }, 25);
    }, delay);

    return () => {
      if (startTimeout.current) clearTimeout(startTimeout.current);
      if (interval.current) clearInterval(interval.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggered]);

  if (!started) {
    return (
      <span
        className={className}
        dangerouslySetInnerHTML={{ __html: "&nbsp;" }}
      />
    );
  }

  return <span className={className}>{display}</span>;
}
