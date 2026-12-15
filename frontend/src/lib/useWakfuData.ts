"use client";

import { useState, useEffect } from "react";

const API_BASE = "/api/data";

export function useWakfuData<T>(file: string): {
  data: T | null;
  loading: boolean;
  error: string | null;
} {
  const [result, setResult] = useState<{ file: string; data: T | null; error: string | null } | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_BASE}?file=${encodeURIComponent(file)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setResult({ file, data: json, error: null });
      })
      .catch((err) => {
        if (!cancelled) setResult({ file, data: null, error: err.message });
      });

    return () => { cancelled = true; };
  }, [file]);

  if (result?.file !== file) return { data: null, loading: true, error: null };
  return { data: result.data, loading: false, error: result.error };
}
