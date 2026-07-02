import { useRef, useState, type MouseEvent } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "motion/react";
import svgPaths from "@/imports/Frame40/svg-uyvmw2pewn";
import faceImg from "@/imports/Frame40/7f6e3561ed042895accabb4a562497df635d13f8.png";
import skullImg from "@/imports/Frame40/9c3663c4b8547afaba1d3480986612c7c04c1e41.png";
import figureImg from "@/imports/Frame40/72419b946e8559246e4a860bd8a4da9e31255519.png";
import streetBg1 from "@/imports/Frame40/febfeacd02ff889f5a5166f92de33cc2d47cc2e4.png";
import streetBg2 from "@/imports/Frame40/05083917c31bf8f109ca2fe574ed7ed68315f4e4.png";

const MONO = "'JetBrains Mono', monospace";
const CLASH = "'Clash Display', sans-serif";
const MONUMENT = "'Monument Extended', sans-serif";
const CREAM = "#F4E6C8";

const paths = svgPaths as Record<string, string>;

// SPARTA letters: left/top in the 900px hero container, fragment destination
// fy mix: negative = up, positive = down — scatter in multiple directions
const LETTERS = [
  { l: 48, t: 634, w: 245.671, h: 239.292, k: "p36bf8500", vb: "0 0 245.671 239.292", fx: -160, fy: -90, fr: -8 },
  { l: 314.87, t: 689.17, w: 246.172, h: 247.374, k: "p2aced380", vb: "0 0 246.172 247.374", fx: -70, fy: 80, fr: 5 },
  { l: 578.69, t: 688.82, w: 246.172, h: 182.368, k: "p132c9100", vb: "0 0 246.172 182.368", fx: 0, fy: -110, fr: -4 },
  { l: 847.52, t: 688.82, w: 124.714, h: 177.449, k: "p117b2200", vb: "0 0 124.714 177.449", fx: 50, fy: 90, fr: 7 },
  { l: 984.82, t: 641.38, w: 147.252, h: 224.885, k: "p1cde0f00", vb: "0 0 147.252 224.885", fx: 120, fy: -80, fr: -6 },
  { l: 1145.83, t: 688.82, w: 246.172, h: 182.368, k: "p19b8d400", vb: "0 0 246.172 182.368", fx: 210, fy: 40, fr: 8 },
];

const ARCHIVE_ITEMS = [
  { title: "THE GENESIS", year: "2011" },
  { title: "PSYCHO RITUAL", year: "2012" },
  { title: "THE SILENCE", year: "2021" },
  { title: "REINCARNATION", year: "2023" },
  { title: "GLOBAL CULT", year: "2026" },
];

// ─── film grain ──────────────────────────────────────────────────────────────
function FilmGrain() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
        opacity: 0.045,
        mixBlendMode: "overlay",
      }}
    />
  );
}

// ─── shared nav ──────────────────────────────────────────────────────────────
function smoothScrollTo(e: MouseEvent<HTMLAnchorElement>, href: string) {
  e.preventDefault();
  const el = document.querySelector(href);
  if (!el) return;
  const rect = (el as HTMLElement).getBoundingClientRect();
  const target = rect.top + window.scrollY;
  const start = window.scrollY;
  const distance = target - start;
  const duration = 800;
  let startTime: number | null = null;

  function step(timestamp: number) {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, start + distance * eased);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function TopNav() {
  return (
    <nav
      className="absolute top-[24px] left-0 right-0 px-[48px] flex items-center justify-between z-20 pointer-events-auto"
    >
      <a
        href="#ident"
        onClick={(e) => smoothScrollTo(e, "#ident")}
        className="font-light text-white text-[16px] tracking-[3.36px] whitespace-nowrap hover:text-[#aaa] transition-colors"
        style={{ fontFamily: MONO }}
      >
        [SPARTA]
      </a>
      <div className="flex items-center gap-[72px] font-light text-white text-[16px] whitespace-nowrap" style={{ fontFamily: MONO }}>
        <a href="#ident" onClick={(e) => smoothScrollTo(e, "#ident")} className="hover:text-[#aaa] transition-colors">[01_IDENT]</a>
        <a href="#logs" onClick={(e) => smoothScrollTo(e, "#logs")} className="hover:text-[#aaa] transition-colors">[02_LOGS]</a>
        <a href="#vision" onClick={(e) => smoothScrollTo(e, "#vision")} className="hover:text-[#aaa] transition-colors">[03_VISION]</a>
      </div>
    </nav>
  );
}

// ─── inline video preview ────────────────────────────────────────────────────
function VideoPreview({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: -6 }}
      transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative border border-[#2a2a2a] bg-[#050505] overflow-hidden"
      style={{ width: 260, aspectRatio: "16/9" }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.22]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")` }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.15) 3px, rgba(255,255,255,0.15) 4px)" }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span style={{ fontFamily: MONO, color: CREAM, fontSize: 11, opacity: 0.6, fontWeight: 300 }}>[ ▶ PLAY ]</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 px-[8px] py-[5px] border-t border-[#181818]">
        <span style={{ fontFamily: MONO, color: "#5F5F5F", fontSize: 10, fontWeight: 300 }}>{label}</span>
      </div>
      {[0.28, 0.65].map((y, i) => (
        <motion.div
          key={i}
          className="absolute left-0 right-0 h-[1px] pointer-events-none"
          style={{ top: `${y * 100}%`, background: CREAM }}
          initial={{ opacity: 0.8, x: i % 2 === 0 ? -5 : 5 }}
          animate={{ opacity: 0, x: 0 }}
          transition={{ duration: 0.14, delay: i * 0.05 }}
        />
      ))}
    </motion.div>
  );
}

// ─── sparta letter: scatter only, no fade ────────────────────────────────────
function SpartaLetter({
  letter,
  scrollYProgress,
  index,
}: {
  letter: (typeof LETTERS)[number];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  scrollYProgress: any;
  index: number;
}) {
  // scatter fully by end of first section: 0.08 → 1.0
  const sx = useTransform(scrollYProgress, [0.08, 1.0], [0, letter.fx]);
  const sy = useTransform(scrollYProgress, [0.08, 1.0], [0, letter.fy]);
  const sr = useTransform(scrollYProgress, [0.08, 1.0], [0, letter.fr]);
  // no opacity, no blur — letters just physically scatter

  return (
    <motion.div
      className="absolute"
      style={{ left: letter.l, top: letter.t, width: letter.w, height: letter.h }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 0.1, 0.22, 1], delay: 0.1 + index * 0.04 }}
    >
      <motion.div className="absolute inset-0" style={{ x: sx, y: sy, rotate: sr }}>
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={letter.vb}>
          <path d={paths[letter.k]} fill={CREAM} />
        </svg>
      </motion.div>
    </motion.div>
  );
}

// ─── hero section — fixed 900px, natural scroll ───────────────────────────────
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [0, 900], [0, 1]);
  const [activeVideo, setActiveVideo] = useState<"left" | "right" | null>(null);
  const [faceHovered, setFaceHovered] = useState(false);

  function toggleVideo(side: "left" | "right") {
    setActiveVideo((prev) => (prev === side ? null : side));
  }

  // face descends and scales down as we scroll through the section
  const faceY = useTransform(scrollYProgress, [0, 0.9], [0, 260]);
  const faceScale = useTransform(scrollYProgress, [0, 0.9], [1, 0.94]);
  const faceRot = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, -1, 0]);

  // left/right UI blocks drift slightly
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const leftMoveY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const leftOp = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const rightMoveY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const rightOp = useTransform(scrollYProgress, [0, 1], [1, 0.72]);

  const ease = [0.22, 0.1, 0.22, 1] as const;

  return (
    // overflow:visible so scattered letters fly freely; zIndex:2 keeps them above the archive section below
    <section id="ident" ref={ref} className="relative bg-black" style={{ height: 900, overflow: "visible", zIndex: 2 }}>
      <TopNav />

      {/* left block */}
      <motion.div
        className="absolute"
        style={{ left: 48, top: 69, width: 388, x: leftX, y: leftMoveY, opacity: leftOp }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.4 }}
      >
        <div className="font-light text-[#777] text-[16px] leading-relaxed" style={{ fontFamily: MONO }}>
          <p>100M+ STREAMS</p>
          <p>An independent movement born</p>
          <p>in Kingston, mutating dancehall</p>
          <p>into a global subculture</p>
        </div>
        <button
          className="block cursor-pointer text-left mt-[36px] text-[16px] font-light whitespace-nowrap"
          style={{
            fontFamily: MONO,
            color: activeVideo === "left" ? CREAM : "#D8D8D8",
            opacity: activeVideo === "left" ? 1 : 0.75,
            transition: "color 0.18s, opacity 0.18s",
          }}
          onClick={() => toggleVideo("left")}
        >
          {activeVideo === "left" ? "[ ■ CLOSE_ARCHIVE_TAPE ]" : "[ ▶ PLAY_ARCHIVE_TAPE ]"}
        </button>
        <AnimatePresence>
          {activeVideo === "left" && (
            <div className="mt-[14px]">
              <VideoPreview label="[ ARCHIVE_TAPE_PREVIEW ]" />
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* SPARTA SVG letters */}
      {LETTERS.map((letter, i) => (
        <SpartaLetter key={i} letter={letter} scrollYProgress={scrollYProgress} index={i} />
      ))}

      {/* face: entry + scroll descent */}
      <motion.div
        className="absolute"
        style={{
          left: "50%",
          top: "calc(50% - 55px)",
          width: 454,
          height: 718,
          translateX: "-50%",
          translateY: "-50%",
          y: faceY,
          scale: faceScale,
          rotate: faceRot,
          zIndex: 10,
        }}
        initial={{ opacity: 0, y: 20, scale: 1.03 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.2 }}
        onMouseEnter={() => setFaceHovered(true)}
        onMouseLeave={() => setFaceHovered(false)}
      >
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(50% + 7.53px)",
            top: "calc(50% + 34.53px)",
            width: 787.054,
            height: 787.054,
            transform: "translate(-50%, -50%)",
          }}
        >
          <img alt="Tommy Lee Sparta" className="absolute inset-0 size-full object-cover max-w-none" src={faceImg} />
          <AnimatePresence>
            {faceHovered && (
              <motion.img
                key="skull"
                alt=""
                aria-hidden
                className="absolute inset-0 size-full object-cover max-w-none"
                src={skullImg}
                initial={{ opacity: 0, x: 4 }}
                animate={{ opacity: 1, x: [4, -3, 2, 0] }}
                exit={{ opacity: 0, x: [0, -3, 2] }}
                transition={{ duration: 0.24, ease: "linear" }}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Tommy Lee label */}
      <motion.p
        className="absolute text-[#6c6c6c] text-[69px] text-right whitespace-nowrap not-italic"
        style={{ fontFamily: CLASH, fontWeight: 700, right: 48, top: 617 }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.55 }}
      >
        Tommy Lee
      </motion.p>

      {/* right block */}
      <motion.div
        className="absolute"
        style={{ left: 1004, top: 217, width: 388, x: rightX, y: rightMoveY, opacity: rightOp }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.45 }}
      >
        <AnimatePresence>
          {activeVideo === "right" && (
            <div className="mb-[14px]">
              <VideoPreview label="[ HERO_FILE_PREVIEW ]" />
            </div>
          )}
        </AnimatePresence>
        <button
          className="block cursor-pointer text-left text-[16px] font-light whitespace-nowrap"
          style={{
            fontFamily: MONO,
            color: activeVideo === "right" ? CREAM : "#D8D8D8",
            opacity: activeVideo === "right" ? 1 : 0.75,
            transition: "color 0.18s, opacity 0.18s",
          }}
          onClick={() => toggleVideo("right")}
        >
          {activeVideo === "right" ? "[ ■ CLOSE_HERO_FILE ]" : "[ ▶ ACCESS_HERO_FILE ]"}
        </button>
        <p
          className="mt-[24px] font-light text-[#777] text-[16px]"
          style={{ fontFamily: MONO, width: 372 }}
        >
          SPARTA is not a name. It is a signal from Kingston. Built from darkness, rhythm and survival.
        </p>
      </motion.div>

    </section>
  );
}

// ─── archive preview panel ────────────────────────────────────────────────────
function ArchivePreview({ era, title }: { era: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04, x: 18 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.97, x: -8 }}
      transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative border border-[#2a2a2a] bg-[#050505] overflow-hidden"
      style={{ width: 220, aspectRatio: "16/9" }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")` }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.15) 3px, rgba(255,255,255,0.15) 4px)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[2px]">
        <span style={{ fontFamily: MONO, color: "#2e2e2e", fontSize: 36, fontWeight: 300 }}>{era}</span>
        <span style={{ fontFamily: MONO, color: "#232323", fontSize: 9, letterSpacing: "0.1em" }}>{title}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 px-[6px] py-[4px] border-t border-[#181818]">
        <span style={{ fontFamily: MONO, color: "#333", fontSize: 9 }}>[ ARCHIVE_VISUAL_FILE ]</span>
      </div>
      {[0.35, 0.7].map((y, i) => (
        <motion.div
          key={i}
          className="absolute left-0 right-0 h-[1px] pointer-events-none"
          style={{ top: `${y * 100}%`, background: "#F4E6C840" }}
          initial={{ opacity: 0.6, x: i % 2 === 0 ? 6 : -4 }}
          animate={{ opacity: 0, x: 0 }}
          transition={{ duration: 0.12, delay: i * 0.04 }}
        />
      ))}
    </motion.div>
  );
}

// ─── archive section — fixed 900px ───────────────────────────────────────────
function ArchiveSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [900, 1800], [0, 1]);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });

  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  // mask scan-reveal driven by scroll
  const maskOp = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const maskY = useTransform(scrollYProgress, [0, 0.5], [40, 0]);
  const maskScale = useTransform(scrollYProgress, [0, 0.5], [0.96, 1]);

  return (
    <section id="logs" ref={ref} className="relative bg-black" style={{ height: 900 }}>
      {/* soft top fade so the section doesn't cut in hard after hero */}
      <div
        className="absolute left-0 right-0 top-0 pointer-events-none z-10"
        style={{ height: 120, background: "linear-gradient(to bottom, #000 0%, transparent 100%)" }}
      />

      <TopNav />

      {/* faint grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(108,108,108,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(108,108,108,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* figure image — scroll-revealed */}
      <motion.div
        className="absolute"
        style={{
          left: "-2.92%",
          right: "43.19%",
          top: "calc(50% + 22px)",
          translateY: "-50%",
          opacity: maskOp,
          y: maskY,
          scale: maskScale,
        }}
      >
        <div className="flex items-center justify-center" style={{ containerType: "size", aspectRatio: "1" }}>
          <div style={{ transform: "rotate(-18.41deg)", flex: "none" }}>
            <img alt="" aria-hidden className="object-cover block" src={figureImg} style={{ width: 624, height: 624 }} />
          </div>
        </div>
      </motion.div>

      {/* left text — stagger on entry */}
      <div className="absolute" style={{ left: 49, top: 192, width: 448 }}>
        {[
          "“The sound is no longer just dancehall.",
          "It’s a mutated gothic chronicle. Every track",
          "is a separate chapter of survival, betrayal,",
          "and spiritual rebirth.”",
          "",
          "— SPARTA ARMY MUSIC INTEL // 2026",
        ].map((line, i) => (
          <motion.p
            key={i}
            className="font-light text-[#777] text-[16px] leading-relaxed"
            style={{ fontFamily: MONO, minHeight: line === "" ? "0.8em" : undefined }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 10 }}
            transition={{ duration: 0.7, ease: [0.22, 0.1, 0.22, 1], delay: 0.05 + i * 0.05 }}
          >
            {line}
          </motion.p>
        ))}
      </div>

      {/* archive list */}
      <div
        className="absolute"
        style={{ left: "calc(50% + 327.5px)", top: 208, transform: "translateX(-50%)", width: 689 }}
      >
        {/* hover preview — positioned left of list */}
        <AnimatePresence>
          {hoveredItem !== null && (
            <div className="absolute" style={{ right: "calc(100% + 28px)", top: hoveredItem * 93 }}>
              <ArchivePreview
                key={hoveredItem}
                era={ARCHIVE_ITEMS[hoveredItem].year}
                title={ARCHIVE_ITEMS[hoveredItem].title}
              />
            </div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-[12px]">
          {ARCHIVE_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              className="flex items-baseline gap-[10px] cursor-default"
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
              transition={{ duration: 0.8, ease: [0.22, 0.1, 0.22, 1], delay: 0.1 + i * 0.07 }}
              onMouseEnter={() => setHoveredItem(i)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <span
                className="text-[69px] not-italic leading-none"
                style={{
                  fontFamily: CLASH,
                  fontWeight: 600,
                  color: hoveredItem === i ? CREAM : hoveredItem !== null ? "#3a3a3a" : "#6c6c6c",
                  transition: "color 0.18s",
                }}
              >
                {item.title.toLowerCase()}
              </span>
              <span
                className="text-[16px] font-light"
                style={{
                  fontFamily: CLASH,
                  fontWeight: 600,
                  color: hoveredItem === i ? "#9a9a9a" : "#4a4a4a",
                  transition: "color 0.18s",
                }}
              >
                {item.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── street section — fixed 1513px ───────────────────────────────────────────
function StreetSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [1800, 3313], [0, 1]);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  // bg parallax
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // big text block moves up slightly as we scroll through
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // "→ IN THE DARK" shifts right per motion context keyframes [0, 0.3118, 0.6553, 1] → x [0,0,121,121]
  const darkLineX = useTransform(scrollYProgress, [0, 0.3118, 0.6553, 1], [0, 0, 121, 121]);

  // footer appears in the lower scroll range
  const footerOp = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);
  const footerY = useTransform(scrollYProgress, [0.55, 0.75], [14, 0]);

  const textLines = [
    { text: "LET’S BUILD", left: "calc(50% - 583.5px)", top: 0, delay: 0 },
    { text: "A NATION", left: 468, top: 125, delay: 0.08 },
    { text: "THAT MOVES", left: 0, top: 239, delay: 0.16 },
  ];

  return (
    <section id="vision" ref={ref} className="relative bg-black" style={{ height: 1513 }}>
      {/* soft top fade into street section */}
      <div
        className="absolute left-0 right-0 top-0 pointer-events-none z-10"
        style={{ height: 160, background: "linear-gradient(to bottom, #000 0%, transparent 100%)" }}
      />

      {/* background images with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0 bg-black" />
        <img alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover max-w-none" src={streetBg1} />
        <img alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover max-w-none" src={streetBg2} />
      </motion.div>

      <div className="sticky top-0 h-screen pointer-events-none z-10">
        <TopNav />
      </div>

      {/* big text — sticky so it stays in view while scrolling */}
      <div className="absolute pointer-events-none" style={{ left: 139, top: 257, bottom: 0, width: 1167 }}>
        <motion.div className="sticky top-[257px]" style={{ y: textY }}>
          {textLines.map(({ text, left, top, delay }) => (
            <motion.p
              key={text}
              className="absolute lowercase not-italic whitespace-nowrap"
              style={{ fontFamily: MONUMENT, color: CREAM, fontSize: 127, left, top }}
              animate={{ opacity: isInView ? 1 : 0 }}
              transition={{ duration: 1.1, ease: [0.22, 0.1, 0.22, 1], delay }}
            >
              {text}
            </motion.p>
          ))}
          {/* → IN THE DARK: scroll-driven x shift */}
          <motion.p
            className="absolute lowercase not-italic whitespace-nowrap"
            style={{ fontFamily: MONUMENT, color: CREAM, fontSize: 127, left: 0, top: 380, x: darkLineX }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 1.1, ease: [0.22, 0.1, 0.22, 1], delay: 0.24 }}
          >
            → IN THE DARK
          </motion.p>
        </motion.div>
      </div>

      {/* footer links */}
      <motion.footer
        className="absolute left-0 right-0 px-[48px] flex items-end justify-between z-20"
        style={{ bottom: 64, opacity: footerOp, y: footerY }}
      >
        <div className="flex gap-[24px]">
          {["[BOOKINGS]", "[MANAGER]"].map((l) => (
            <span key={l} className="font-light text-[#777] text-[16px] cursor-pointer hover:text-[#aaa] transition-colors" style={{ fontFamily: MONO }}>
              {l}
            </span>
          ))}
        </div>
        <div className="flex flex-col items-center gap-[10px]">
          {["[SPOTIFY]", "[APPLE_MUSIC]", "[YOUTUBE]"].map((l) => (
            <span key={l} className="font-light text-white text-[16px] cursor-pointer hover:text-[#aaa] transition-colors" style={{ fontFamily: MONO }}>
              {l}
            </span>
          ))}
        </div>
        <span className="font-light text-[#777] text-[16px] cursor-pointer hover:text-[#aaa] transition-colors" style={{ fontFamily: MONO }}>
          [DESIGN_KADO]
        </span>
      </motion.footer>

      {/* unofficial label */}
      <motion.div
        className="absolute left-0 right-0 px-[48px] z-20"
        style={{ bottom: 10, opacity: footerOp }}
      >
        <p className="font-light text-[#2e2e2e] text-[10px]" style={{ fontFamily: MONO }}>
          [UNOFFICIAL_CONCEPT] — Non-commercial web design exploration. Not affiliated with or endorsed by Tommy Lee Sparta, his management, label, or rightsholders.
        </p>
      </motion.div>
    </section>
  );
}

// ─── app ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-black w-[1440px] mx-auto">
      <FilmGrain />
      <HeroSection />
      <ArchiveSection />
      <StreetSection />
    </div>
  );
}
