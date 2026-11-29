"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const bootMessages = [
  "WAKING THE WORKSPACE",
  "INDEXING PROJECT DIRECTORIES",
  "MOUNTING CREATIVE SYSTEMS",
  "ESTABLISHING SECURE CONNECTION",
  "ACCESS GRANTED",
];

export default function MatrixBoot() {
  const [visible, setVisible] = useState(true);
  const [messageIndex, setMessageIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipSequence = useRef<(() => void) | null>(null);
  const reduceMotion = useReducedMotion();

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem("okh-boot-seen", "1");
    } catch {
      // The intro is decorative. Storage restrictions must never block the site.
    }
    skipSequence.current?.();
    setVisible(false);
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("okh-boot-seen") === "1";
    } catch {
      alreadySeen = false;
    }

    const directSectionLink = Boolean(window.location.hash && window.location.hash !== "#home");
    if (alreadySeen || reduceMotion || directSectionLink) {
      setVisible(false);
      return;
    }

    document.body.classList.add("matrix-boot-lock");
    let dismissed = false;
    const timers: number[] = [];

    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      timers.forEach(window.clearTimeout);
      timers.length = 0;
      try {
        sessionStorage.setItem("okh-boot-seen", "1");
      } catch {
        // Continue without session storage.
      }
      setVisible(false);
      document.body.classList.remove("matrix-boot-lock");
    };

    skipSequence.current = finish;

    bootMessages.forEach((message, index) => {
      timers.push(window.setTimeout(() => {
        setMessageIndex(index);
      }, 320 + index * 690));
    });

    timers.push(window.setTimeout(finish, 4250));

    return () => {
      timers.forEach(window.clearTimeout);
      document.body.classList.remove("matrix-boot-lock");
      skipSequence.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!visible || reduceMotion || !canvas) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    const glyphs = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\\\=+-_*";
    const fontSize = 15;
    const density = window.innerWidth < 700 ? 1.65 : 1.25;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let frame = 0;
    let lastDraw = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      canvas!.style.width = width + "px";
      canvas!.style.height = height + "px";
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(width / (fontSize * density));
      drops = Array.from({ length: columns }, () => Math.random() * -45);
      context!.fillStyle = "#050a09";
      context!.fillRect(0, 0, width, height);
    }

    function draw(time: number) {
      if (time - lastDraw < 36) {
        frame = window.requestAnimationFrame(draw);
        return;
      }
      lastDraw = time;
      context!.fillStyle = "rgba(3, 8, 7, 0.115)";
      context!.fillRect(0, 0, width, height);
      context!.font = fontSize + "px ui-monospace, SFMono-Regular, Consolas, monospace";

      for (let i = 0; i < columns; i += 1) {
        const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * fontSize * density;
        const y = drops[i] * fontSize;
        const bright = Math.random() > 0.972;
        context!.fillStyle = bright
          ? "rgba(213, 255, 225, 0.95)"
          : "rgba(75, 208, 135, " + (0.2 + Math.random() * 0.58).toFixed(2) + ")";
        context!.fillText(glyph, x, y);

        if (y > height && Math.random() > 0.978) drops[i] = Math.random() * -24;
        else drops[i] += 0.34 + Math.random() * 0.42;
      }

      frame = window.requestAnimationFrame(draw);
    }

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      context.clearRect(0, 0, width, height);
    };
  }, [visible, reduceMotion]);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          className="matrix-boot"
          role="status"
          aria-live="polite"
          aria-label="Portfolio loading sequence"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(5px)", scale: 1.025 }}
          transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
        >
          <canvas ref={canvasRef} className="matrix-boot-canvas" aria-hidden="true" />
          <div className="matrix-boot-shade" aria-hidden="true" />
          <div className="matrix-boot-grid" aria-hidden="true" />

          <motion.div
            className="matrix-boot-console"
            initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="matrix-boot-brand">
              <span className="matrix-boot-led" />
              OKH <span>/</span> INDEPENDENT SYSTEMS
            </div>
            <p className="matrix-boot-overline">PERSONAL WORKSPACE · BOTSWANA</p>
            <h2>
              {messageIndex === bootMessages.length - 1 ? "ACCESS GRANTED" : "SYSTEM INITIALIZING"}
              <span className="matrix-boot-cursor" aria-hidden="true">_</span>
            </h2>
            <div className="matrix-boot-terminal">
              <span className="matrix-boot-prompt">root@onkemetse:~$</span>
              <span>{bootMessages[messageIndex]}</span>
              <span className="matrix-boot-check" aria-hidden="true">
                {messageIndex === bootMessages.length - 1 ? "✓" : "···"}
              </span>
            </div>
            <div className="matrix-boot-progress" aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: (messageIndex + 1) / bootMessages.length }}
                transition={{ duration: 0.46, ease: "easeOut" }}
              />
            </div>
            <div className="matrix-boot-foot">
              <span>BUILDING SOMETHING BETTER</span>
              <span>{String(messageIndex + 1).padStart(2, "0")} / 05</span>
            </div>
          </motion.div>

          <button className="matrix-boot-skip" type="button" onClick={dismiss}>
            Skip intro <span aria-hidden="true">↗</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
