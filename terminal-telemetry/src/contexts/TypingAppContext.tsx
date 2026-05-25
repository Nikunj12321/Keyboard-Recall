"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { PRESET_LAYOUTS, KeyboardLayout, buildKeyMap, LayoutId } from "@/lib/keyboard-layouts";

interface TypingAppState {
  activeLayout: KeyboardLayout;
  customLayouts: KeyboardLayout[];
  setActiveLayout: (layout: KeyboardLayout) => void;
  addCustomLayout: (layout: KeyboardLayout) => void;
  deleteCustomLayout: (layoutId: string) => void;
  keyMap: Map<string, string>;
}

const TypingAppContext = createContext<TypingAppState | null>(null);

const STORAGE_KEY = "tt_custom_layouts";
const ACTIVE_LAYOUT_KEY = "tt_active_layout";

export function TypingAppProvider({ children }: { children: ReactNode }) {
  const [activeLayout, setActiveLayoutState] = useState<KeyboardLayout>(PRESET_LAYOUTS[0]);
  const [customLayouts, setCustomLayouts] = useState<KeyboardLayout[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setCustomLayouts(JSON.parse(stored));
      const activeId = localStorage.getItem(ACTIVE_LAYOUT_KEY);
      if (activeId) {
        const found = [...PRESET_LAYOUTS, ...(JSON.parse(stored || "[]") as KeyboardLayout[])].find(
          (l) => l.id === activeId
        );
        if (found) setActiveLayoutState(found);
      }
    } catch {}
  }, []);

  const setActiveLayout = (layout: KeyboardLayout) => {
    setActiveLayoutState(layout);
    localStorage.setItem(ACTIVE_LAYOUT_KEY, layout.id);
  };

  const addCustomLayout = (layout: KeyboardLayout) => {
    setCustomLayouts((prev) => {
      const next = [...prev.filter((l) => l.id !== layout.id), layout];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    setActiveLayout(layout);
  };

  const deleteCustomLayout = (layoutId: string) => {
    setCustomLayouts((prev) => {
      const next = prev.filter((l) => l.id !== layoutId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    // If the deleted layout was active, switch back to QWERTY
    if (activeLayout.id === layoutId) {
      setActiveLayout(PRESET_LAYOUTS[0]);
    }
  };

  const keyMap = buildKeyMap(activeLayout);

  return (
    <TypingAppContext.Provider value={{ activeLayout, customLayouts, setActiveLayout, addCustomLayout, deleteCustomLayout, keyMap }}>
      {children}
    </TypingAppContext.Provider>
  );
}

export function useTypingApp() {
  const ctx = useContext(TypingAppContext);
  if (!ctx) throw new Error("useTypingApp must be used inside TypingAppProvider");
  return ctx;
}
