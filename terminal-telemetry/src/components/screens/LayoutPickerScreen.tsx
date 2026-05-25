"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTypingApp } from "@/contexts/TypingAppContext";
import { PRESET_LAYOUTS, KeyboardLayout } from "@/lib/keyboard-layouts";
import CustomLayoutBuilder from "./CustomLayoutBuilder";
import { ArrowRight, Trash2 } from "lucide-react";

export default function LayoutPickerScreen() {
  const router = useRouter();
  const { activeLayout, customLayouts, setActiveLayout, addCustomLayout, deleteCustomLayout } = useTypingApp();
  const [showBuilder, setShowBuilder] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const allLayouts = [...PRESET_LAYOUTS, ...customLayouts];

  const handleLayoutSelect = (layout: KeyboardLayout) => {
    setActiveLayout(layout);
  };

  const handleNext = () => {
    router.push("/prose-picker");
  };

  const handleSaveCustom = (layout: KeyboardLayout) => {
    addCustomLayout(layout);
    setShowBuilder(false);
  };

  const handleDelete = (layoutId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmDeleteId(layoutId);
  };

  const confirmDelete = (layoutId: string) => {
    deleteCustomLayout(layoutId);
    setConfirmDeleteId(null);
  };

  return (
    <div className="min-h-svh w-full flex flex-col p-3 md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-2xl mx-auto flex flex-col gap-4"
      >
        {/* Header */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--color-border)" }}>
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--color-primary)" }}
              />
              <span
                className="text-xs tracking-wider uppercase"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-text-secondary)" }}
              >
                SYSTEM LOG: ACTIVE_STATION
              </span>
            </div>
            <span
              className="text-[10px] font-mono"
              style={{ color: "var(--color-accent)" }}
            >
              CALIBRATE_v2.0
            </span>
          </div>

          {/* Hero Card */}
          <div
            className="border p-4 rounded-lg"
            style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
          >
            <h2
              className="text-lg uppercase tracking-wide"
              style={{ fontFamily: "var(--font-heading)", color: "var(--color-text-primary)" }}
            >
              Select Hardware Matrix
            </h2>
            <p
              className="text-xs mt-1 leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              To capture true finger velocity metrics, calibrate the workspace to your physical switch layout. Select a
              baseline profile or build a custom mapping.
            </p>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col gap-2">
          {allLayouts.map((layout, i) => {
            const isActive = activeLayout.id === layout.id;
            const isCustom = layout.isCustom === true;
            const isConfirming = confirmDeleteId === layout.id;
            return (
              <motion.div
                key={layout.id}
                className="relative"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <motion.button
                  onClick={() => handleLayoutSelect(layout)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left p-3 rounded border-2 transition-all"
                  style={{
                    backgroundColor: "var(--color-surface, #151921)",
                    borderColor: isActive ? "var(--color-primary)" : "var(--color-border)",
                    paddingRight: isCustom ? "2.5rem" : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-sm font-bold"
                      style={{ fontFamily: "var(--font-heading)", color: "var(--color-text-primary)" }}
                    >
                      {layout.name}
                    </span>
                    {isActive && (
                      <span
                        className="text-[9px] px-1.5 py-0.5 rounded font-bold"
                        style={{
                          backgroundColor: "var(--color-primary)",
                          color: "var(--color-surface, #08090A)",
                        }}
                      >
                        ACTIVE BASELINE
                      </span>
                    )}
                    {!isActive && (
                      <span className="text-[9px]" style={{ color: "var(--color-text-secondary)" }}>
                        {layout.subtitle}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] mt-1" style={{ color: "var(--color-text-secondary)" }}>
                    {layout.description}
                  </p>
                </motion.button>

                {/* Delete button — custom layouts only */}
                {isCustom && !isConfirming && (
                  <motion.button
                    onClick={(e) => handleDelete(layout.id, e)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-2.5 right-2.5 p-1 rounded transition-colors"
                    style={{ color: "var(--color-text-secondary)" }}
                    title="Delete layout"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </motion.button>
                )}

                {/* Confirm delete */}
                <AnimatePresence>
                  {isCustom && isConfirming && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute inset-0 rounded flex items-center justify-between px-3 gap-2"
                      style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "2px solid var(--color-states-error)" }}
                    >
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ fontFamily: "var(--font-heading)", color: "var(--color-states-error)" }}
                      >
                        DELETE {layout.name}?
                      </span>
                      <div className="flex gap-2">
                        <motion.button
                          onClick={() => setConfirmDeleteId(null)}
                          whileTap={{ scale: 0.95 }}
                          className="px-2 py-1 rounded text-[10px] font-bold border transition-all"
                          style={{
                            fontFamily: "var(--font-heading)",
                            borderColor: "var(--color-border)",
                            color: "var(--color-text-secondary)",
                          }}
                        >
                          CANCEL
                        </motion.button>
                        <motion.button
                          onClick={() => confirmDelete(layout.id)}
                          whileTap={{ scale: 0.95 }}
                          className="px-2 py-1 rounded text-[10px] font-bold transition-all"
                          style={{
                            fontFamily: "var(--font-heading)",
                            backgroundColor: "var(--color-states-error)",
                            color: "#fff",
                          }}
                        >
                          CONFIRM
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

          {/* Custom Builder Card */}
          <div
            className="border p-3 rounded flex flex-col gap-2"
            style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-xs font-bold flex items-center gap-1.5"
                style={{ color: "var(--color-accent, #08090A)" }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                BESPOKE LAYOUT CONSTRUCTOR
              </span>
              <span className="text-[9px] uppercase" style={{ color: "var(--color-text-secondary)" }}>
                Module Ready
              </span>
            </div>
            <p className="text-[10px] leading-normal" style={{ color: "var(--color-text-secondary)" }}>
              Assign each key individually on a virtual diagram to match your custom split ortholinear physical key
              layout.
            </p>
            <motion.button
              onClick={() => setShowBuilder(true)}
              whileTap={{ scale: 0.97 }}
              className="w-full py-1.5 text-center text-[10px] font-bold border rounded transition-all"
              style={{
                color: "var(--color-accent, #08090A)",
                borderColor: "rgba(8,9,10,0.3)",
              }}
            >
              INITIALIZE BUILDER CANVAS
            </motion.button>
          </div>
        </div>

        {/* Footer CTA */}
        <div
          className="mt-4 pt-3 border-t flex items-center justify-between"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="flex flex-col">
            <span className="text-[9px]" style={{ color: "var(--color-text-secondary)" }}>
              ACTIVE BASELINE
            </span>
            <span
              className="text-xs font-mono font-bold"
              style={{ color: "var(--color-primary)" }}
            >
              {activeLayout.name} // {activeLayout.subtitle}
            </span>
          </div>
          <motion.button
            onClick={handleNext}
            whileTap={{ scale: 0.95 }}
            whileHover={{ opacity: 0.9 }}
            className="px-5 py-2.5 rounded text-xs font-bold tracking-widest flex items-center gap-2 transition-all"
            style={{
              fontFamily: "var(--font-heading)",
              backgroundColor: "var(--color-primary)",
              color: "var(--color-surface, #08090A)",
            }}
          >
            <span>CHOOSE PROSE</span>
            <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </motion.button>
        </div>
      </motion.div>

      {/* Custom Builder Modal */}
      <AnimatePresence>
        {showBuilder && (
          <CustomLayoutBuilder onSave={handleSaveCustom} onClose={() => setShowBuilder(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
