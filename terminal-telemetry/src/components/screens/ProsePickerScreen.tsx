"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { useTypingApp } from "@/contexts/TypingAppContext";
import { PROSE_PASSAGES, ProsePassage, getPassagesByLength } from "@/lib/prose-passages";
import { ArrowLeft, Search } from "lucide-react";

// Re-export for backward compatibility (TypingArenaScreen imports PASSAGES from here)
export { PROSE_PASSAGES as PASSAGES };

const LENGTH_FILTERS = [
  { label: "ALL", min: 0, max: Infinity },
  { label: "SHORT", min: 0, max: 200, desc: "<200 chars" },
  { label: "MEDIUM", min: 200, max: 500, desc: "200–500" },
  { label: "LONG", min: 500, max: 750, desc: "500–750" },
  { label: "MARATHON", min: 750, max: Infinity, desc: "750+" },
];

const CATEGORIES = ["all", "classic-literature", "science", "technical", "philosophy", "history", "technology", "horror", "dystopian", "psychology", "environmental"];

export default function ProsePickerScreen() {
  const router = useRouter();
  const { activeLayout } = useTypingApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLengthFilter, setActiveLengthFilter] = useState("ALL");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPassages = useMemo(() => {
    const lengthFilter = LENGTH_FILTERS.find((f) => f.label === activeLengthFilter)!;
    return PROSE_PASSAGES.filter((p) => {
      const matchesLength = p.charCount >= lengthFilter.min && p.charCount <= lengthFilter.max;
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLength && matchesCategory && matchesSearch;
    });
  }, [activeLengthFilter, activeCategory, searchQuery]);

  const handleSelectPassage = (id: string) => {
    sessionStorage.setItem("tt_selected_prose", id);
    router.push("/typing-arena");
  };

  const getLengthLabel = (chars: number) => {
    if (chars < 200) return "SHORT";
    if (chars < 500) return "MEDIUM";
    if (chars < 750) return "LONG";
    return "MARATHON";
  };

  const getLengthColor = (chars: number) => {
    if (chars < 200) return "var(--color-states-success)";
    if (chars < 500) return "var(--color-secondary)";
    if (chars < 750) return "var(--color-states-warning)";
    return "var(--color-states-error)";
  };

  return (
    <div className="min-h-svh w-full flex flex-col p-3 md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-3xl mx-auto flex flex-col gap-4"
      >
        {/* Top nav */}
        <div
          className="flex items-center justify-between border-b pb-2"
          style={{ borderColor: "var(--color-border)" }}
        >
          <motion.button
            onClick={() => router.push("/")}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 text-xs transition-colors"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
            <span>BACK</span>
          </motion.button>
          <span
            className="text-[10px] tracking-widest"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
          >
            CALIBRATION_PROSE_LIBRARY — {filteredPassages.length}/{PROSE_PASSAGES.length} ENTRIES
          </span>
        </div>

        {/* Info panel */}
        <div
          className="border p-4 rounded"
          style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
        >
          <h3
            className="text-base uppercase tracking-wide"
            style={{ fontFamily: "var(--font-heading)", color: "var(--color-text-primary)" }}
          >
            Select Prose Target
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--color-text-secondary)" }}>
            {PROSE_PASSAGES.length} passages across {CATEGORIES.length - 1} categories. Active layout:{" "}
            <span style={{ color: "var(--color-primary)" }}>{activeLayout.name}</span>
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
            style={{ color: "var(--color-text-secondary)" }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, author, or category..."
            className="w-full pl-8 pr-4 py-2 rounded border text-xs outline-none transition-colors"
            style={{
              backgroundColor: "var(--color-text-muted)",
              borderColor: searchQuery ? "var(--color-secondary)" : "var(--color-border)",
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-body)",
            }}
          />
        </div>

        {/* Length filter */}
        <div className="flex gap-1.5 flex-wrap">
          {LENGTH_FILTERS.map((f) => (
            <motion.button
              key={f.label}
              onClick={() => setActiveLengthFilter(f.label)}
              whileTap={{ scale: 0.95 }}
              className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border transition-all"
              style={{
                fontFamily: "var(--font-heading)",
                backgroundColor: activeLengthFilter === f.label ? "var(--color-primary)" : "var(--color-text-muted)",
                color: activeLengthFilter === f.label ? "#08090A" : "var(--color-text-secondary)",
                borderColor: activeLengthFilter === f.label ? "var(--color-primary)" : "var(--color-border)",
              }}
            >
              {f.label}
              {"desc" in f && (
                <span className="ml-1 opacity-60 font-normal">{f.desc}</span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex gap-1 flex-wrap">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileTap={{ scale: 0.95 }}
              className="px-2 py-0.5 rounded text-[9px] uppercase tracking-wider border transition-all"
              style={{
                fontFamily: "var(--font-heading)",
                backgroundColor: activeCategory === cat ? "rgba(0,229,255,0.15)" : "transparent",
                color: activeCategory === cat ? "var(--color-secondary)" : "var(--color-text-secondary)",
                borderColor: activeCategory === cat ? "var(--color-secondary)" : "var(--color-border)",
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Passage list */}
        <div className="flex flex-col gap-2 overflow-y-auto max-h-[480px] pr-1">
          {filteredPassages.length === 0 ? (
            <div
              className="text-center py-12 text-xs"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
            >
              NO PASSAGES MATCH CURRENT FILTERS
            </div>
          ) : (
            filteredPassages.map((passage, i) => (
              <motion.button
                key={passage.id}
                onClick={() => handleSelectPassage(passage.id)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.025, 0.3) }}
                whileHover={{ scale: 1.005 }}
                whileTap={{ scale: 0.98 }}
                className="w-full text-left p-3 rounded border flex flex-col gap-2 transition-all"
                style={{ backgroundColor: "#151921", borderColor: "var(--color-border)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-text-secondary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
                }}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span
                      className="text-xs font-bold tracking-wider truncate"
                      style={{ fontFamily: "var(--font-heading)", color: "var(--color-text-primary)" }}
                    >
                      {passage.title}
                    </span>
                    <span className="text-[9px]" style={{ color: "var(--color-text-secondary)" }}>
                      {passage.author}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className="text-[9px] px-1.5 py-0.5 rounded font-bold border"
                      style={{
                        color: getLengthColor(passage.charCount),
                        borderColor: getLengthColor(passage.charCount),
                        backgroundColor: `${getLengthColor(passage.charCount)}18`,
                      }}
                    >
                      {getLengthLabel(passage.charCount)}
                    </span>
                    <span className="text-[9px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
                      {passage.charCount} CH
                    </span>
                  </div>
                </div>
                <p
                  className="text-[11px] leading-relaxed line-clamp-2"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {passage.text}
                </p>
                <div
                  className="flex items-center justify-between text-[9px]"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <span
                    className="px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: "var(--color-text-muted)" }}
                  >
                    {passage.category}
                  </span>
                  <span>SELECT PASSAGE →</span>
                </div>
              </motion.button>
            ))
          )}
        </div>

        {/* Footer status */}
        <div
          className="pt-3 border-t flex items-center justify-between"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="flex flex-col">
            <span
              className="text-[9px]"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
            >
              SYS_INTEGRITY
            </span>
            <span className="text-[10px] font-mono" style={{ color: "var(--color-states-success)" }}>
              ALL MODULES READY
            </span>
          </div>
          <span className="text-[10px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
            {filteredPassages.length} ENTRIES LOADED
          </span>
        </div>
      </motion.div>
    </div>
  );
}
