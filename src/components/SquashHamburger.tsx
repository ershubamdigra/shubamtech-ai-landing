import { motion } from "framer-motion";

interface SquashHamburgerProps {
  open: boolean;
  variant?: "desktop" | "mobile";
}

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

export default function SquashHamburger({
  open,
  variant = "desktop",
}: SquashHamburgerProps) {
  const isMobile = variant === "mobile";
  const width = isMobile ? 15 : 18;
  const height = isMobile ? 10 : 12;
  const barHeight = isMobile ? 1.2 : 1.5;

  return (
    <div className="relative" style={{ width, height }}>
      {/* top bar */}
      <motion.span
        className="absolute left-0 w-full rounded-full bg-white"
        style={{ height: barHeight }}
        initial={false}
        animate={{
          top: open ? "50%" : "0%",
          y: open ? "-50%" : "0%",
          rotate: open ? 45 : 0,
        }}
        transition={spring}
      />
      {/* middle bar */}
      <motion.span
        className="absolute left-0 top-1/2 w-full rounded-full bg-white"
        style={{ height: barHeight, y: "-50%" }}
        initial={false}
        animate={{
          opacity: open ? 0 : 1,
          scale: open ? 0 : 1,
        }}
        transition={spring}
      />
      {/* bottom bar */}
      <motion.span
        className="absolute left-0 w-full rounded-full bg-white"
        style={{ height: barHeight }}
        initial={false}
        animate={{
          top: open ? "50%" : "100%",
          y: open ? "-50%" : "-100%",
          rotate: open ? -45 : 0,
        }}
        transition={spring}
      />
    </div>
  );
}
