import { useEffect, useRef, useState } from "react";

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";

function randomChar(): string {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

interface ScrambleTextProps {
  text: string;
  isHovered: boolean;
  className?: string;
}

export default function ScrambleText({
  text,
  isHovered,
  className,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frame = useRef(0);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isHovered) {
      frame.current = 0;

      interval.current = setInterval(() => {
        frame.current += 1;
        const cursor = Math.floor(frame.current / 4);

        const next = text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < cursor) return ch;
            return randomChar();
          })
          .join("");

        setDisplay(next);

        if (cursor >= text.length) {
          if (interval.current) clearInterval(interval.current);
        }
      }, 25);
    } else {
      if (interval.current) clearInterval(interval.current);
      setDisplay(text);
    }

    return () => {
      if (interval.current) clearInterval(interval.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, text]);

  return <span className={className}>{display}</span>;
}
