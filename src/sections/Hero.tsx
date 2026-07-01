import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ScrambleIn from "../components/ScrambleIn";
import { VIDEOS } from "../constants/videos";

interface HeroProps {
  entranceComplete: boolean;
}

const SENSITIVITY = 0.8;
const PIXELS_PER_SECOND = 120;

export default function Hero({ entranceComplete }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastX = useRef<number | null>(null);
  const targetTime = useRef(0);
  const pendingTime = useRef<number | null>(null);
  const isSeeking = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applySeek = (time: number) => {
      const duration = video.duration || 0;
      const clamped = Math.max(0, Math.min(duration, time));
      targetTime.current = clamped;

      if (isSeeking.current) {
        pendingTime.current = clamped;
        return;
      }

      isSeeking.current = true;
      video.currentTime = clamped;
    };

    const handleSeeked = () => {
      if (
        pendingTime.current !== null &&
        pendingTime.current !== video.currentTime
      ) {
        const next = pendingTime.current;
        pendingTime.current = null;
        video.currentTime = next;
      } else {
        pendingTime.current = null;
        isSeeking.current = false;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (lastX.current === null) {
        lastX.current = e.clientX;
        return;
      }
      const deltaX = e.clientX - lastX.current;
      lastX.current = e.clientX;

      const deltaSeconds = (deltaX * SENSITIVITY) / PIXELS_PER_SECOND;
      applySeek(targetTime.current + deltaSeconds);
    };

    video.addEventListener("seeked", handleSeeked);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      video.removeEventListener("seeked", handleSeeked);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="relative h-screen h-[100dvh] w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        src={VIDEOS.hero}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* dot grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* watermark */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 w-full -translate-x-1/2 select-none whitespace-nowrap text-center font-anton uppercase opacity-10"
        style={{
          transform: "translate(-50%, calc(-50% + 50px))",
          fontSize: "clamp(120px, 30vw, 521px)",
          letterSpacing: "-4px",
          backgroundImage:
            "radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        TRANSCENDENCE
      </div>

      <div className="relative z-10 flex h-full flex-col px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-24 md:px-8">
        <div className="flex-1" />

        <motion.div
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: entranceComplete ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex flex-col gap-4">
            <h1 className="text-[clamp(40px,10vw,100px)] font-light leading-[0.95] tracking-[-0.03em] text-white">
              <ScrambleIn
                text="Brain"
                delay={200}
                triggered={entranceComplete}
              />
              <br />
              <ScrambleIn
                text="And Body"
                delay={500}
                triggered={entranceComplete}
              />
            </h1>

            <motion.p
              className="max-w-sm text-[13px] leading-relaxed text-white/60 sm:text-[15px]"
              initial={{ y: 25, opacity: 0 }}
              animate={{
                y: entranceComplete ? 0 : 25,
                opacity: entranceComplete ? 1 : 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.215, 0.61, 0.355, 1.0],
              }}
            >
              Built at the intersection of neuroscience and artificial
              intelligence. SynapseX continuously maps neural pathways,
              cognitive load, and physiological states into a single adaptive
              intelligence layer.
            </motion.p>
          </div>

          <h1 className="text-left text-[clamp(40px,10vw,100px)] font-light leading-[0.95] tracking-[-0.03em] text-white md:text-right">
            <ScrambleIn text="One" delay={700} triggered={entranceComplete} />
            <br />
            <ScrambleIn
              text="Network"
              delay={1000}
              triggered={entranceComplete}
            />
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
