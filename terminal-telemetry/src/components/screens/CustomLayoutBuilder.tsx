"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, AlertCircle } from "lucide-react";
import { PHYSICAL_ROWS, KeyboardLayout } from "@/lib/keyboard-layouts";

interface CustomLayoutBuilderProps {
  onSave: (layout: KeyboardLayout) => void;
  onClose: () => void;
}

export default function CustomLayoutBuilder({ onSave, onClose }: CustomLayoutBuilderProps) {
  const [layoutName, setLayoutName] = useState("");
  const [keyValues, setKeyValues] = useState<string[][]>(
    PHYSICAL_ROWS.map((row) => row.map(() => ""))
  );
  const [activeKey, setActiveKey] = useState<{ row: number; col: number } | null>(null);
  const [error, setError] = useState("");

  const handleKeyClick = useCallback((row: number, col: number) => {
    setActiveKey({ row, col });
  }, []);

  const handleKeyInput = useCallback(
    (e: React.KeyboardEvent) => {
      if (!activeKey) return;
      // Don't intercept when the user is typing in the name input
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      e.preventDefault();
      const key = e.key;
      if (key.length === 1) {
        setKeyValues((prev) => {
          const next = prev.map((r) => [...r]);
          next[activeKey.row][activeKey.col] = key.toLowerCase();
          return next;
        });
        // Auto-advance to next key
        const { row, col } = activeKey;
        const nextCol = col + 1;
        if (nextCol < PHYSICAL_ROWS[row].length) {
          setActiveKey({ row, col: nextCol });
        } else if (row + 1 < PHYSICAL_ROWS.length) {
          setActiveKey({ row: row + 1, col: 0 });
        } else {
          setActiveKey(null);
        }
      }
    },
    [activeKey]
  );

  const handleSave = () => {
    if (!layoutName.trim()) {
      setError("Layout name is required.");
      return;
    }
    const allFilled = keyValues.every((row) => row.every((k) => k !== ""));
    if (!allFilled) {
      setError("All keys must be assigned before saving.");
      return;
    }
    const id = `custom-${layoutName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
    onSave({
      id,
      name: layoutName.toUpperCase(),
      subtitle: "CUSTOM BUILD",
      description: `Custom layout: ${layoutName}`,
      rows: keyValues,
      isCustom: true,
    });
  };

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className="w-full max-w-2xl bg-[#0d1117] border border-[#151921] rounded-lg p-6 flex flex-col gap-5"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onKeyDown={handleKeyInput}
        tabIndex={0}
        style={{ outline: "none" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2
              className="text-base font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-heading)", color: "var(--color-secondary)" }}
            >
              BESPOKE LAYOUT CONSTRUCTOR
            </h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
              Click a key, then press the character you want it to output.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#151921] transition-colors"
            style={{ color: "var(--color-text-secondary)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Layout Name */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-[10px] uppercase tracking-wider"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
          >
            Layout Name
          </label>
          <input
            type="text"
            value={layoutName}
            onChange={(e) => { setLayoutName(e.target.value); setError(""); }}
            onKeyDown={(e) => e.stopPropagation()}
            placeholder="e.g. Workman, Halmak, My Layout"
            className="w-full bg-[#151921] border border-[#1F242D] rounded px-3 py-2 text-sm outline-none focus:border-[var(--color-secondary)] transition-colors placeholder:text-[#626875]"
            style={{ fontFamily: "var(--font-body)", color: "var(--color-text-primary)" }}
          />
        </div>

        {/* Visual keyboard */}
        <div className="flex flex-col gap-2">
          <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}>
            Key Assignment Grid — {activeKey ? `ASSIGNING KEY (${PHYSICAL_ROWS[activeKey.row][activeKey.col].toUpperCase()})` : "CLICK A KEY TO ASSIGN"}
          </div>
          {PHYSICAL_ROWS.map((row, ri) => (
            <div key={ri} className="flex gap-1.5 justify-center">
              {ri === 1 && <div className="w-5" />}
              {ri === 2 && <div className="w-10" />}
              {row.map((physKey, ci) => {
                const assigned = keyValues[ri][ci];
                const isActive = activeKey?.row === ri && activeKey?.col === ci;
                return (
                  <motion.button
                    key={physKey}
                    onClick={() => handleKeyClick(ri, ci)}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded text-center text-xs font-bold uppercase border transition-all flex flex-col items-center justify-center gap-0.5"
                    style={{
                      fontFamily: "var(--font-heading)",
                      borderColor: isActive
                        ? "var(--color-secondary)"
                        : assigned
                        ? "var(--color-states-success)"
                        : "var(--color-border)",
                      backgroundColor: isActive
                        ? "rgba(0,229,255,0.1)"
                        : assigned
                        ? "rgba(57,255,20,0.06)"
                        : "var(--color-text-muted)",
                      color: isActive
                        ? "var(--color-secondary)"
                        : assigned
                        ? "var(--color-states-success)"
                        : "var(--color-text-secondary)",
                      outline: "none",
                    }}
                  >
                    <span className="text-[9px]" style={{ color: "var(--color-text-secondary)", opacity: 0.5 }}>
                      {physKey.toUpperCase()}
                    </span>
                    <span>{assigned || "·"}</span>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Progress + error */}
        <div className="flex items-center justify-between">
          <div className="text-[10px]" style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}>
            {keyValues.flat().filter(Boolean).length} / {PHYSICAL_ROWS.flat().length} KEYS ASSIGNED
          </div>
          <div className="w-40 h-1 rounded-full bg-[#1F242D] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${(keyValues.flat().filter(Boolean).length / PHYSICAL_ROWS.flat().length) * 100}%`,
                backgroundColor: "var(--color-states-success)",
              }}
            />
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs px-3 py-2 rounded"
              style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "var(--color-states-error)" }}
            >
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Save */}
        <motion.button
          onClick={handleSave}
          whileTap={{ scale: 0.97 }}
          whileHover={{ opacity: 0.9 }}
          className="w-full py-2.5 rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
          style={{
            fontFamily: "var(--font-heading)",
            backgroundColor: "var(--color-primary)",
            color: "var(--color-accent)",
          }}
        >
          <Check className="w-4 h-4" />
          SAVE CUSTOM LAYOUT
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
