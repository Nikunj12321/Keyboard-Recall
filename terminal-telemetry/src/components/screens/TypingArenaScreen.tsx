"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useTypingApp } from "@/contexts/TypingAppContext";
import { PASSAGES } from "@/components/screens/ProsePickerScreen";
import { translateKey } from "@/lib/keyboard-layouts";
import { memory } from "@eazo/sdk";

interface DataPoint {
  timestamp: number;
  words: number;
  wpm: number;
  wpm2: number;
}

export default function TypingArenaScreen() {
  const router = useRouter();
  const { activeLayout, keyMap } = useTypingApp();
  const [proseId, setProseId] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [errors, setErrors] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [telemetryData, setTelemetryData] = useState<DataPoint[]>([]);
  const [lastWpm, setLastWpm] = useState(0);
  const prevInputLenRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showKeyboard, setShowKeyboard] = useState(true);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  useEffect(() => {
    const stored = sessionStorage.getItem("tt_selected_prose");
    if (stored) {
      setProseId(stored);
      const found = PASSAGES.find((p) => p.id === stored);
      setText(found?.text || PASSAGES[0].text);
    } else {
      setText(PASSAGES[0].text);
    }
  }, []);

  const currentWords = useMemo(() => {
    return userInput.trim().split(/\s+/).filter(Boolean).length;
  }, [userInput]);

  const currentWpm = useMemo(() => {
    if (!startTime) return 0;
    const elapsed = (Date.now() - startTime) / 1000 / 60;
    if (elapsed === 0) return 0;
    return Math.round(currentWords / elapsed);
  }, [currentWords, startTime]);

  const currentWpm2 = useMemo(() => {
    if (telemetryData.length < 2) return 0;
    const recent = telemetryData.slice(-5);
    const wpmGradient =
      recent.reduce((sum, d, i, arr) => {
        if (i === 0) return 0;
        return sum + (d.wpm - arr[i - 1].wpm);
      }, 0) / Math.max(recent.length - 1, 1);
    return parseFloat(wpmGradient.toFixed(1));
  }, [telemetryData]);

  const progress = useMemo(() => {
    return Math.min(Math.round((userInput.length / text.length) * 100), 100);
  }, [userInput, text]);

  useEffect(() => {
    if (!startTime) return;
    const interval = setInterval(() => {
      const wpm = currentWpm;
      const wpm2 = currentWpm2;
      setTelemetryData((prev) => [
        ...prev,
        { timestamp: Date.now(), words: currentWords, wpm, wpm2 },
      ]);
      setLastWpm(wpm);
    }, 500);
    return () => clearInterval(interval);
  }, [startTime, currentWpm, currentWpm2, currentWords]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Tab" || e.key === "Escape") {
      e.preventDefault();
      return;
    }
    if (!startTime && e.key.length === 1) {
      setStartTime(Date.now());
    }

    // Handle backspace by physical code so it works on all layouts
    if (e.code === "Backspace" || e.key === "Backspace") {
      e.preventDefault();
      setUserInput((prev) => prev.slice(0, -1));
      return;
    }

    const translatedKey = translateKey(
      { key: e.key, code: e.code, shiftKey: e.shiftKey },
      keyMap
    );

    if (translatedKey.length === 1) {
      e.preventDefault();
      const nextIndex = userInput.length;
      const expected = text[nextIndex];
      if (translatedKey !== expected) {
        setErrors((prev) => prev + 1);
      }
      setUserInput((prev) => prev + translatedKey);
    }
  };

  useEffect(() => {
    if (userInput.length === text.length && text.length > 0 && startTime) {
      sessionStorage.setItem("tt_telemetry", JSON.stringify(telemetryData));
      sessionStorage.setItem(
        "tt_session_stats",
        JSON.stringify({ errors, words: currentWords, wpm: currentWpm, wpm2: currentWpm2 })
      );
      const duration = parseFloat(((Date.now() - startTime) / 1000).toFixed(1));
      memory.reportAction({
        content: `User completed typing session: "${proseId}" — ${currentWpm} WPM, ${errors} errors, ${duration}s`,
        event_type: "create",
        page: "typing-arena",
        metadata: {
          type: "complete_typing_session",
          prose_id: proseId,
          layout: activeLayout.id,
          wpm: currentWpm,
          wpm2: currentWpm2,
          errors,
          words: currentWords,
          duration_sec: duration,
          action_kind: "domain_event",
          action_type: "typing_session_complete",
          count_delta: 1,
        },
      }).catch(() => {});
      setTimeout(() => router.push("/results"), 400);
    }
  }, [userInput, text, telemetryData, errors, currentWords, currentWpm, currentWpm2, router, startTime, proseId, activeLayout]);

  const chars = text.split("").map((char, i) => {
    if (i < userInput.length) {
      return userInput[i] === char ? { char, state: "correct" } : { char, state: "error" };
    } else if (i === userInput.length) {
      return { char, state: "current" };
    } else {
      return { char, state: "pending" };
    }
  });

  const nextExpectedKey = text[userInput.length] || "";
  const highlightedKey = nextExpectedKey.toLowerCase();

  return (
    <div className="min-h-svh w-full flex flex-col p-3 md:p-5">
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-6xl mx-auto flex flex-col gap-3 flex-1"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        style={{ outline: "none" }}
      >
        {/* Top nav */}
        <div
          className="flex items-center justify-between border-b pb-2"
          style={{ borderColor: "var(--color-border)" }}
        >
          <motion.button
            onClick={() => router.push("/prose-picker")}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 text-xs transition-colors"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
            <span>ABORT SESSION</span>
          </motion.button>
          <div
            className="flex items-center gap-1.5 border px-2 py-0.5 rounded text-[10px]"
            style={{
              backgroundColor: "var(--color-text-muted)",
              borderColor: "var(--color-border)",
              color: "var(--color-primary)",
              fontFamily: "var(--font-heading)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--color-primary)" }}
            />
            <span>RECORDING TELEMETRY</span>
          </div>
        </div>

        {/* Metrics HUD */}
        <div className="grid grid-cols-3 gap-2">
          <div
            className="border p-2.5 rounded text-center"
            style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
          >
            <span
              className="text-[8px] block uppercase tracking-wider"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
            >
              VELOCITY (WPM)
            </span>
            <div className="flex items-baseline justify-center gap-0.5 mt-0.5">
              <span
                className="text-lg font-bold font-mono"
                style={{ color: "var(--color-primary)" }}
              >
                {currentWpm}
              </span>
              <span className="text-[8px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
                RAW
              </span>
            </div>
          </div>

          <div
            className="border p-2.5 rounded text-center"
            style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
          >
            <span
              className="text-[8px] block uppercase tracking-wider"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
            >
              ACCEL (WPM²)
            </span>
            <div className="flex items-baseline justify-center gap-0.5 mt-0.5">
              <span
                className="text-lg font-bold font-mono"
                style={{ color: "var(--color-secondary)" }}
              >
                {currentWpm2 >= 0 ? `+${currentWpm2}` : currentWpm2}
              </span>
              <span className="text-[8px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
                ACC
              </span>
            </div>
          </div>

          <div
            className="border p-2.5 rounded text-center"
            style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
          >
            <span
              className="text-[8px] block uppercase tracking-wider"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
            >
              CALIBRATION
            </span>
            <div className="flex items-baseline justify-center gap-0.5 mt-0.5">
              <span
                className="text-lg font-bold font-mono"
                style={{ color: "var(--color-text-primary)" }}
              >
                {progress}%
              </span>
              <span className="text-[8px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
                INDEX
              </span>
            </div>
          </div>
        </div>

        {/* Typing Track */}
        <div
          className="border-2 p-5 md:p-7 rounded-lg relative min-h-[200px] md:min-h-[240px] flex items-start"
          style={{
            backgroundColor: "var(--color-text-muted)",
            borderColor: "var(--color-border)",
          }}
        >
          <div
            className="w-full text-base md:text-lg leading-loose tracking-wider font-mono select-none break-words whitespace-pre-wrap"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {chars.map((c, i) => {
              let cls = "char-pending";
              if (c.state === "correct") cls = "char-correct";
              else if (c.state === "error") cls = "char-error";
              else if (c.state === "current") cls = "char-current";
              return (
                <span key={i} className={cls}>
                  {c.char}
                </span>
              );
            })}
          </div>
          <span
            className="absolute bottom-1 right-2 text-[8px] font-mono tracking-widest uppercase"
            style={{ color: "var(--color-accent, #08090A)" }}
          >
            INTERCEPTOR_ACTIVE
          </span>
        </div>

        {/* Visual keyboard */}
        <div
          className="border p-3 rounded flex flex-col gap-1"
          style={{ backgroundColor: "#151921", borderColor: "var(--color-border)" }}
        >
          <div className="flex justify-between items-center mb-1 text-[8px] tracking-widest uppercase">
            <span style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}>
              ACTIVE CALIBRATION COMPANION MATRIX: {activeLayout.name}
            </span>
            <div className="flex items-center gap-3">
              <span style={{ color: "var(--color-primary)" }}>KEY_STROKE: OK</span>
              <button
                onClick={() => setShowKeyboard((prev) => !prev)}
                className="px-2 py-0.5 rounded border text-[9px] font-bold transition-all"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--color-text-secondary)",
                  borderColor: "var(--color-border)",
                }}
              >
                {showKeyboard ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>
          <AnimatePresence initial={false}>
            {showKeyboard && (
              <motion.div
                key="keyboard"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                style={{ overflow: "hidden" }}
              >
                <div className="flex flex-col gap-1.5 pt-1">
                  {activeLayout.rows.map((row, ri) => (
                    <div
                      key={ri}
                      className="flex gap-1.5 justify-center"
                      style={{ paddingLeft: ri === 1 ? "12px" : ri === 2 ? "24px" : 0 }}
                    >
                      {row.map((k) => {
                        const isHighlighted = k.toLowerCase() === highlightedKey;
                        return (
                          <span
                            key={k}
                            className="w-10 h-10 md:w-11 md:h-11 rounded text-xs md:text-sm font-bold flex items-center justify-center border transition-all"
                            style={{
                              backgroundColor: isHighlighted
                                ? "var(--color-primary)"
                                : "var(--color-text-muted)",
                              color: isHighlighted ? "#08090A" : "var(--color-text-secondary)",
                              borderColor: isHighlighted
                                ? "var(--color-primary)"
                                : "var(--color-border)",
                              boxShadow: isHighlighted ? "0 0 6px var(--color-primary)" : "none",
                            }}
                          >
                            {k.toUpperCase()}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div
          className="pt-3 border-t flex items-center justify-between"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: errors > 0 ? "var(--color-states-warning)" : "var(--color-states-success)" }}
            />
            <span className="text-[10px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
              {errors} errors logged
            </span>
          </div>
          {progress === 100 && (
            <motion.button
              onClick={() => router.push("/results")}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded text-xs font-bold tracking-widest flex items-center gap-1.5 transition-all"
              style={{
                fontFamily: "var(--font-heading)",
                backgroundColor: "var(--color-secondary)",
                color: "#08090A",
              }}
            >
              <span>SECURE ANALYSIS</span>
              <CheckCircle className="w-4 h-4" strokeWidth={3} />
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
