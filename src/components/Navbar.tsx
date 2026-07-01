import { useState } from "react";
import { motion } from "framer-motion";
import SynapseXLogo from "./SynapseXLogo";
import SquashHamburger from "./SquashHamburger";
import ScrambleText from "./ScrambleText";

interface NavbarProps {
  entranceComplete: boolean;
}

function scrollToSection(multiplier: number) {
  window.scrollTo({
    top: window.innerHeight * multiplier,
    behavior: "smooth",
  });
}

export default function Navbar({ entranceComplete }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [aboutHover, setAboutHover] = useState(false);
  const [metricsHover, setMetricsHover] = useState(false);
  const [downloadHover, setDownloadHover] = useState(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 z-50 flex h-20 w-full items-center justify-between px-4 sm:px-6 md:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* ---------- DESKTOP ---------- */}
      <div className="hidden w-full items-center justify-between sm:flex">
        <div className="flex items-center gap-2">
          {/* Logo pill */}
          <motion.div
            className={
              (open ? "hidden md:flex " : "flex ") +
              "h-12 items-center gap-2 rounded-[14px] bg-white/15 px-5 backdrop-blur-md"
            }
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.22)" }}
            whileTap={{ scale: 0.98 }}
          >
            <SynapseXLogo size={18} className="text-white" />
            <span className="text-[16px] font-medium tracking-tight text-white">
              Shubamtech.ai
            </span>
          </motion.div>

          {/* Expanding menu pill */}
          <motion.div
            className="flex h-12 items-center overflow-hidden rounded-[14px] bg-white/15 backdrop-blur-md"
            initial={false}
            animate={{ width: open ? 290 : 48 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          >
            <button
              onClick={() => setOpen((v) => !v)}
              className={
                open
                  ? "ml-1.5 flex h-9 w-9 items-center justify-center rounded-[11px] bg-white/10 hover:bg-white/20"
                  : "flex h-12 w-12 items-center justify-center rounded-[14px]"
              }
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <SquashHamburger open={open} variant="desktop" />
            </button>

            <motion.div
              className="flex items-center gap-6 whitespace-nowrap px-5"
              initial={false}
              animate={{
                opacity: open ? 1 : 0,
                x: open ? 0 : 15,
              }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => scrollToSection(1)}
                onMouseEnter={() => setAboutHover(true)}
                onMouseLeave={() => setAboutHover(false)}
                className="text-[16px] font-normal text-white/85 hover:text-white"
              >
                <ScrambleText text="About" isHovered={aboutHover} />
              </button>
              <button
                onClick={() => scrollToSection(2)}
                onMouseEnter={() => setMetricsHover(true)}
                onMouseLeave={() => setMetricsHover(false)}
                className="text-[16px] font-normal text-white/85 hover:text-white"
              >
                <ScrambleText text="Metrics" isHovered={metricsHover} />
              </button>
            </motion.div>
          </motion.div>
        </div>

        <motion.button
          className="flex h-12 items-center gap-2 rounded-full bg-white px-6 text-black"
          whileHover={{ scale: 1.03, backgroundColor: "#e2e2e6" }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setDownloadHover(true)}
          onMouseLeave={() => setDownloadHover(false)}
        >
          <i className="bi bi-apple text-[16px]" />
          <ScrambleText
            text="Download"
            isHovered={downloadHover}
            className="text-[16px] font-medium"
          />
        </motion.button>
      </div>

      {/* ---------- MOBILE ---------- */}
      <div className="flex w-full items-center gap-2 sm:hidden">
        <motion.div
          className="flex h-9 items-center gap-1.5 overflow-hidden rounded-[10px] bg-white/15 px-3.5 backdrop-blur-md"
          initial={false}
          animate={{ width: open ? 0 : "auto", opacity: open ? 0 : 1, paddingLeft: open ? 0 : 14, paddingRight: open ? 0 : 14 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
        >
          <SynapseXLogo size={14} className="text-white" />
          <span className="whitespace-nowrap text-[13px] font-medium tracking-tight text-white">
            SynapseX
          </span>
        </motion.div>

        <motion.div
          className="flex h-9 items-center overflow-hidden rounded-[10px] bg-white/15 backdrop-blur-md"
          initial={false}
          animate={{ width: open ? "100%" : 48 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
        >
          <button
            onClick={() => setOpen((v) => !v)}
            className={
              open
                ? "ml-1.5 flex h-7 w-7 items-center justify-center rounded-[9px] bg-white/10"
                : "flex h-9 w-9 items-center justify-center rounded-[10px]"
            }
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <SquashHamburger open={open} variant="mobile" />
          </button>

          <motion.div
            className="flex items-center gap-4 whitespace-nowrap px-4"
            initial={false}
            animate={{ opacity: open ? 1 : 0, x: open ? 0 : 15 }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => {
                scrollToSection(1);
                setOpen(false);
              }}
              className="text-[13px] font-normal text-white/85"
            >
              About
            </button>
            <button
              onClick={() => {
                scrollToSection(2);
                setOpen(false);
              }}
              className="text-[13px] font-normal text-white/85"
            >
              Metrics
            </button>
          </motion.div>
        </motion.div>

        <motion.button
          className="ml-auto flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-black"
          whileTap={{ scale: 0.97 }}
        >
          <i className="bi bi-apple text-[13px]" />
          <span className="text-[13px] font-medium">Download</span>
        </motion.button>
      </div>
    </motion.nav>
  );
}
