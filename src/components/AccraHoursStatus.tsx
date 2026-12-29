"use client";

import React, { useEffect, useState } from "react";
import { getAccraHoursStatus } from "@/lib/site-config";

interface AccraHoursStatusProps {
  variant?: "light" | "dark";
}

export default function AccraHoursStatus({
  variant = "light",
}: AccraHoursStatusProps) {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
  } | null>(null);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setStatus(getAccraHoursStatus());
    });
    const interval = window.setInterval(() => {
      setStatus(getAccraHoursStatus());
    }, 60_000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, []);

  if (!status) return null;

  const textClass = variant === "dark" ? "text-slate-300" : "text-slate-600";
  const closedDotClass = variant === "dark" ? "bg-slate-500" : "bg-slate-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${textClass}`}
    >
      <span
        aria-hidden="true"
        className={`w-2 h-2 rounded-full ${
          status.isOpen ? "bg-emerald-500" : closedDotClass
        }`}
      />
      <span>{status.label}</span>
    </span>
  );
}
