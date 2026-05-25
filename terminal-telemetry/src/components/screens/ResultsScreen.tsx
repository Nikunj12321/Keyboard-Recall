"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CheckCircle } from "lucide-react";
import { useTypingApp } from "@/contexts/TypingAppContext";

interface DataPoint {
  timestamp: number;
  words: number;
  wpm: number;
  wpm2: number;
}

interface SessionStats {
  errors: number;
  words: number;
  wpm: number;
  wpm2: number;
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="border rounded px-2 py-1.5 text-[10px] font-mono"
      style={{ backgroundColor: "var(--color-accent)", borderColor: "var(--color-border)" }}
    >
      <div style={{ color: "var(--color-text-secondary)" }} className="mb-1">
        T+{label}s
      </div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.color }}>
          {p.name.toUpperCase()}: {p.value}
        </div>
      ))}
    </div>
  );
};

export default function ResultsScreen() {
  const router = useRouter();
  const { activeLayout } = useTypingApp();
  const [telemetry, setTelemetry] = useState<DataPoint[]>([]);
  const [stats, setStats] = useState<SessionStats | null>(null);
  const [runId] = useState(() => Math.floor(10000 + Math.random() * 90000));

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("tt_telemetry");
      const rawStats = sessionStorage.getItem("tt_session_stats");
      if (raw) setTelemetry(JSON.parse(raw));
      if (rawStats) setStats(JSON.parse(rawStats));
    } catch {}
  }, []);

  const chartData = useMemo(() => {
    if (!telemetry.length) return [];
    const start = telemetry[0].timestamp;
    return telemetry.map((d, i) => ({
      t: parseFloat(((d.timestamp - start) / 1000).toFixed(1)),
      words: d.words,
      wpm: d.wpm,
      wpm2: d.wpm2,
    }));
  }, [telemetry]);

  const avgWpm = useMemo(() => {
    if (!chartData.length) return stats?.wpm ?? 0;
    const vals = chartData.map((d) => d.wpm).filter((v) => v > 0);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  }, [chartData, stats]);

  const peakWpm2 = useMemo(() => {
    if (!chartData.length) return stats?.wpm2 ?? 0;
    const vals = chartData.map((d) => d.wpm2);
    return vals.length ? Math.max(...vals) : 0;
  }, [chartData, stats]);

  const sessionDuration = useMemo(() => {
    if (!telemetry.length) return 0;
    return parseFloat(
      ((telemetry[telemetry.length - 1].timestamp - telemetry[0].timestamp) / 1000).toFixed(1)
    );
  }, [telemetry]);

  const accuracy = useMemo(() => {
    if (!stats) return "100%";
    const totalChars = (stats.words * 5) + stats.errors;
    return totalChars > 0
      ? `${((1 - stats.errors / totalChars) * 100).toFixed(1)}%`
      : "100%";
  }, [stats]);

  return (
    <div className="min-h-svh w-full flex flex-col p-3 md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-6xl mx-auto flex flex-col gap-4"
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b pb-2"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4" style={{ color: "var(--color-states-success)" }} strokeWidth={2.5} />
            <span
              className="text-xs tracking-wider"
              style={{ fontFamily: "var(--font-heading)", color: "var(--color-text-primary)" }}
            >
              DIAGNOSTIC SECURED
            </span>
          </div>
          <span className="text-[9px] font-mono" style={{ color: "var(--color-text-secondary)" }}>
            RUN_ID: #{runId}
          </span>
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { label: "AVERAGE VELOCITY", value: avgWpm, unit: "WPM", color: "var(--color-primary)" },
            {
              label: "PEAK ACCELERATION",
              value: peakWpm2 >= 0 ? `+${peakWpm2}` : peakWpm2,
              unit: "WPM²",
              color: "var(--color-secondary)",
            },
            {
              label: "KEYMAP STRIKE ERROR",
              value: accuracy,
              unit: `${stats?.errors ?? 0} ERR`,
              color: "var(--color-text-primary)",
              unitColor: "var(--color-states-warning)",
            },
            {
              label: "SESSION DURATION",
              value: sessionDuration,
              unit: "SEC",
              color: "var(--color-text-primary)",
            },
          ].map((metric) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="border p-3 rounded"
              style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
            >
              <span
                className="text-[8px] block uppercase tracking-wider"
                style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)" }}
              >
                {metric.label}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-xl font-bold font-mono" style={{ color: metric.color }}>
                  {metric.value}
                </span>
                <span
                  className="text-[9px] font-mono"
                  style={{ color: metric.unitColor ?? "var(--color-text-secondary)" }}
                >
                  {metric.unit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Words over time chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="border p-3 rounded flex flex-col gap-3"
          style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
        >
          <div
            className="flex items-center justify-between border-b pb-1.5"
            style={{ borderColor: "var(--color-border)" }}
          >
            <span
              className="text-[9px] uppercase tracking-wider"
              style={{ color: "var(--color-text-primary)", fontFamily: "var(--font-heading)" }}
            >
              Words Over Time
            </span>
            <span className="text-[8px]" style={{ color: "var(--color-text-secondary)" }}>
              EPOCH: 0.5-SEC INTERVALS
            </span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={chartData} margin={{ top: 4, right: 8, bottom: 4, left: -20 }}>
              <defs>
                <linearGradient id="wordsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#39FF14" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#39FF14" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 2" stroke="#151921" />
              <XAxis dataKey="t" tick={{ fontSize: 8, fill: "#626875", fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} label={{ value: "SEC", fontSize: 7, fill: "#626875", position: "insideRight", offset: 8 }} />
              <YAxis tick={{ fontSize: 8, fill: "#626875", fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="words" name="words" stroke="#39FF14" strokeWidth={2} fill="url(#wordsGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* WPM chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="border p-3 rounded flex flex-col gap-3"
          style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
        >
          <div
            className="flex items-center justify-between border-b pb-1.5"
            style={{ borderColor: "var(--color-border)" }}
          >
            <span
              className="text-[9px] uppercase tracking-wider"
              style={{ color: "var(--color-text-primary)", fontFamily: "var(--font-heading)" }}
            >
              Velocity Dynamics Graph (WPM)
            </span>
            <div className="flex items-center gap-3 text-[7px] font-mono">
              <span className="flex items-center gap-1" style={{ color: "#39FF14" }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#39FF14" }} />
                VELOCITY
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 4, left: -20 }}>
              <CartesianGrid strokeDasharray="2 2" stroke="#151921" />
              <XAxis dataKey="t" tick={{ fontSize: 8, fill: "#626875", fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 8, fill: "#626875", fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="wpm" name="wpm" stroke="#39FF14" strokeWidth={2} dot={false} activeDot={{ r: 3, fill: "#39FF14" }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* WPM² chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="border p-3 rounded flex flex-col gap-3"
          style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
        >
          <div
            className="flex items-center justify-between border-b pb-1.5"
            style={{ borderColor: "var(--color-border)" }}
          >
            <span
              className="text-[9px] uppercase tracking-wider"
              style={{ color: "var(--color-text-primary)", fontFamily: "var(--font-heading)" }}
            >
              Acceleration Telemetry (WPM²)
            </span>
            <div className="flex items-center gap-3 text-[7px] font-mono">
              <span className="flex items-center gap-1" style={{ color: "#00E5FF" }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#00E5FF" }} />
                ACCEL (WPM²)
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 4, left: -20 }}>
              <CartesianGrid strokeDasharray="2 2" stroke="#151921" />
              <XAxis dataKey="t" tick={{ fontSize: 8, fill: "#626875", fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 8, fill: "#626875", fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="wpm2" name="wpm2" stroke="#00E5FF" strokeWidth={1.5} dot={false} activeDot={{ r: 3, fill: "#00E5FF" }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Analysis note */}
        <div
          className="border p-3 rounded"
          style={{ backgroundColor: "var(--color-text-muted)", borderColor: "var(--color-border)" }}
        >
          <h4
            className="text-[10px] uppercase tracking-widest flex items-center gap-1"
            style={{ color: "var(--color-secondary)", fontFamily: "var(--font-heading)" }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            BIOMETRIC HEATMAP VERIFICATION
          </h4>
          <p className="text-[10px] mt-1 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            Active layout: <span style={{ color: "var(--color-primary)" }}>{activeLayout.name}</span>. 
            {avgWpm > 80
              ? " High velocity index confirmed. Keymap tracking confirms balanced lateral index travel."
              : " Continue calibration cycles to improve velocity index. Lateral finger patterns suggest further layout optimization."}
            {(stats?.errors ?? 0) > 3 &&
              " Minor strike deviation detected on row switches. Consider calibrating with Gallium v2 to optimize accuracy."}
          </p>
        </div>

        {/* Footer actions */}
        <div
          className="pt-3 border-t flex gap-2"
          style={{ borderColor: "var(--color-border)" }}
        >
          <motion.button
            onClick={() => router.push("/")}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-2.5 text-center text-xs font-bold tracking-widest rounded border transition-all"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-text-secondary)",
              borderColor: "var(--color-border)",
            }}
          >
            RECONFIGURE HARDWARE
          </motion.button>
          <motion.button
            onClick={() => router.push("/typing-arena")}
            whileTap={{ scale: 0.97 }}
            whileHover={{ opacity: 0.9 }}
            className="flex-1 py-2.5 text-center text-xs font-bold tracking-widest rounded transition-all"
            style={{
              fontFamily: "var(--font-heading)",
              backgroundColor: "var(--color-primary)",
              color: "#08090A",
            }}
          >
            RE-RUN BENCHMARK
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
