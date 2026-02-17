import { useState } from "react";

export function usePostSolve() {
  const [figure,  setFigure]  = useState<any>(null);
  const [stats,   setStats]   = useState<Record<string, number[]> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);   // ← NEW

  async function submit(payload: unknown) {
    setLoading(true);
    setError(null);
    setWarning(null);                 // clear previous banner
    try {
      const res  = await fetch(
        // process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/solve",
        process.env.NEXT_PUBLIC_API_URL ?? "https://bigpicturefastapi-production-a6ae.up.railway.app/solve",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();

      /* ---------- hard failure: no figure --------- */
      if ("error" in data && !("figure" in data)) {
        throw new Error(data.error);
      }

      /* ---------- soft failure / warning ---------- */
      if ("warning" in data) setWarning(data.warning);

      if ("figure" in data) {
        setFigure(JSON.parse(data.figure));
        setStats(data.stats);
      }
    } catch (e: any) {
      setError(e.message || "Unknown error");
      setFigure(null);
      setStats(null);
    } finally {
      setLoading(false);
    }
  }

  return { figure, stats, loading, error, warning, submit };
}
