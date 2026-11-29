"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

type TerminalLine = {
  id: number;
  kind: "command" | "output" | "success";
  cwd?: string;
  text: string;
};

type TerminalStep = {
  cwd: string;
  command: string;
  output: string[];
};

const SESSION_KEY = "okh-terminal-seen-v3";

type MatrixBootProps = { forcePlay?: boolean };

const terminalSteps: TerminalStep[] = [
  {
    cwd: "~",
    command: "whoami",
    output: ["visitor"],
  },
  {
    cwd: "~",
    command: "pwd",
    output: ["/home/visitor"],
  },
  {
    cwd: "~",
    command: "ls --color=auto -lah ~/portfolio",
    output: [
      "total 28K",
      "drwxr-xr-x  6 visitor visitor 4.0K Nov 29 10:42 .",
      "drwxr-xr-x  4 visitor visitor 4.0K Nov 29 10:41 ..",
      "drwxr-xr-x  2 visitor visitor 4.0K Nov 29 10:42 about",
      "drwxr-xr-x  2 visitor visitor 4.0K Nov 29 10:42 contact",
      "drwxr-xr-x  2 visitor visitor 4.0K Nov 29 10:42 work",
      "-rw-r--r--  1 visitor visitor 1.2K Nov 29 10:42 manifest.json",
    ],
  },
  {
    cwd: "~",
    command: "cd ~/portfolio",
    output: [],
  },
  {
    cwd: "~/portfolio",
    command: "cat manifest.json",
    output: [
      "{",
      '  "workspace": "onkemetse-portfolio",',
      '  "access": "public",',
      '  "mode": "read-only"',
      "}",
    ],
  },
  {
    cwd: "~/portfolio",
    command: "./open-workspace --public --read-only",
    output: [
      "[ ok ] public workspace verified",
      "[ ok ] read-only session established",
      "[ ok ] portfolio index mounted",
      "[ ok ] project archive available",
    ],
  },
];

export default function MatrixBoot({ forcePlay = false }: MatrixBootProps) {
  const [visible, setVisible] = useState(true);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [activeLineId, setActiveLineId] = useState<number | null>(null);
  const [phase, setPhase] = useState<"running" | "granted" | "revealing">("running");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const cancelSequence = useRef<(() => void) | null>(null);
  const reduceMotion = useReducedMotion();

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // The intro is decorative. Storage restrictions must never block the site.
    }
    cancelSequence.current?.();
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const directSectionLink = Boolean(window.location.hash && window.location.hash !== "#home");
    if (reduceMotion || (!forcePlay && (alreadySeen || directSectionLink))) {
      setVisible(false);
      return;
    }

    document.body.classList.add("matrix-boot-lock");

    let cancelled = false;
    const timers: number[] = [];

    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      timers.forEach(window.clearTimeout);
      timers.length = 0;
      cancelSequence.current = null;

      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Continue without session storage.
      }

      document.body.classList.remove("matrix-boot-lock");
      setVisible(false);
    };

    cancelSequence.current = finish;

    const pause = (duration: number) => new Promise<void>((resolve) => {
      timers.push(window.setTimeout(resolve, duration));
    });

    let lineId = 0;

    const addOutput = (text: string) => {
      setLines((current) => [
        ...current,
        {
          id: lineId++,
          kind: text.startsWith("[ ok ]") ? "success" : "output",
          text,
        },
      ]);
    };

    const runSession = async () => {
      for (const step of terminalSteps) {
        const commandId = lineId++;
        setActiveLineId(commandId);
        setLines((current) => [
          ...current,
          {
            id: commandId,
            kind: "command",
            cwd: step.cwd,
            text: "",
          },
        ]);

        for (let index = 0; index < step.command.length; index += 1) {
          await pause(17);
          if (cancelled) return;

          const typed = step.command.slice(0, index + 1);
          setLines((current) => current.map((line) => (
            line.id === commandId ? { ...line, text: typed } : line
          )));
        }

        setActiveLineId(null);
        await pause(135);
        if (cancelled) return;

        for (const output of step.output) {
          addOutput(output);
          await pause(output.startsWith("[ ok ]") ? 145 : 62);
          if (cancelled) return;
        }

        await pause(190);
        if (cancelled) return;
      }

      setPhase("granted");
      await pause(1050);
      if (cancelled) return;

      setPhase("revealing");
      await pause(950);
      if (cancelled) return;

      finish();
    };

    void runSession();

    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
      document.body.classList.remove("matrix-boot-lock");
      cancelSequence.current = null;
    };
  }, [forcePlay, reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!visible || reduceMotion || !canvas) return;

    const targetCanvas = canvas as HTMLCanvasElement;
    const context = targetCanvas.getContext("2d", { alpha: false });
    if (!context) return;
    const drawingContext = context as CanvasRenderingContext2D;

    const glyphs = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\=+-_*";
    const fontSize = 14;
    const density = window.innerWidth < 700 ? 2.35 : 2.05;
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
      targetCanvas.width = Math.round(width * dpr);
      targetCanvas.height = Math.round(height * dpr);
      targetCanvas.style.width = width + "px";
      targetCanvas.style.height = height + "px";
      drawingContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(width / (fontSize * density));
      drops = Array.from({ length: columns }, () => Math.random() * -35);
      drawingContext.fillStyle = "#080b10";
      drawingContext.fillRect(0, 0, width, height);
    }

    function draw(time: number) {
      if (time - lastDraw < 48) {
        frame = window.requestAnimationFrame(draw);
        return;
      }
      lastDraw = time;
      drawingContext.fillStyle = "rgba(8, 11, 16, 0.19)";
      drawingContext.fillRect(0, 0, width, height);
      drawingContext.font = fontSize + "px JetBrains Mono, Consolas, monospace";

      for (let index = 0; index < columns; index += 1) {
        const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = index * fontSize * density;
        const y = drops[index] * fontSize;
        drawingContext.fillStyle = "rgba(127, 165, 132, " + (0.08 + Math.random() * 0.12).toFixed(2) + ")";
        drawingContext.fillText(glyph, x, y);

        if (y > height && Math.random() > 0.982) drops[index] = Math.random() * -22;
        else drops[index] += 0.3 + Math.random() * 0.35;
      }

      frame = window.requestAnimationFrame(draw);
    }

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      drawingContext.clearRect(0, 0, width, height);
    };
  }, [visible, reduceMotion]);

  useEffect(() => {
    const terminalBody = terminalBodyRef.current;
    if (terminalBody) terminalBody.scrollTop = terminalBody.scrollHeight;
  }, [lines, phase]);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          className="matrix-boot"
          role="status"
          aria-live="polite"
          aria-label="Opening the public portfolio workspace"
          initial={{ opacity: 1, backgroundColor: "#080b10" }}
          animate={{
            opacity: 1,
            backgroundColor: phase === "revealing" ? "#f3f5fa" : "#080b10",
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: phase === "revealing" ? 1.05 : 0.2, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.canvas
            ref={canvasRef}
            className="matrix-boot-canvas"
            aria-hidden="true"
            animate={{ opacity: phase === "revealing" ? 0 : 0.16 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          />

          <motion.div
            className="terminal-window"
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{
              opacity: phase === "revealing" ? 0 : 1,
              y: phase === "revealing" ? -12 : 0,
              scale: phase === "revealing" ? 0.985 : 1,
            }}
            transition={{ duration: phase === "revealing" ? 0.7 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="terminal-titlebar">
              <div className="terminal-window-controls" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-title">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1.5" y="2" width="13" height="12" rx="2" stroke="currentColor" />
                  <path d="m4 6 2 2-2 2M8 10h3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                visitor㉿onkemetse: ~/portfolio
              </span>
              <span className="terminal-shell-label">zsh</span>
            </div>

            <div className="terminal-body" ref={terminalBodyRef}>
              <div className="terminal-lines">
                {lines.map((line) => (
                  <div className={"terminal-line terminal-line-" + line.kind} key={line.id}>
                    {line.kind === "command" && (
                      <>
                        <div className="terminal-prompt-top">
                          <span>┌──(</span>
                          <b>visitor㉿onkemetse</b>
                          <span>)-[</span>
                          <em>{line.cwd}</em>
                          <span>]</span>
                        </div>
                        <div className="terminal-command-row">
                          <span className="terminal-prompt-bottom">└─$</span>
                          <span className="terminal-line-text">{line.text}</span>
                          {line.id === activeLineId && (
                            <span className="terminal-caret" aria-hidden="true" />
                          )}
                        </div>
                      </>
                    )}
                    {line.kind !== "command" && (
                      <span className="terminal-line-text">{line.text}</span>
                    )}
                  </div>
                ))}
              </div>

              {phase !== "running" && (
                <motion.div
                  className="terminal-access"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, ease: "easeOut" }}
                >
                  <span>SESSION COMPLETE</span>
                  <strong>ACCESS GRANTED</strong>
                  <small>Opening public workspace...</small>
                </motion.div>
              )}
            </div>

            <div className="terminal-statusbar">
              <span><i /> visitor@onkemetse</span>
              <span>~/portfolio</span>
              <span>UTF-8</span>
            </div>
          </motion.div>

          <button className="matrix-boot-skip" type="button" onClick={dismiss}>
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
