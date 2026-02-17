import { InputPayload } from "@/types";

export function validateLive(input: InputPayload): string[] {
  const w: string[] = [];

  /* ---------- Rule 1: eligibility only 0/1 ---------- */
  for (const j in input.e) {
    for (const r in input.e[j]) {
      const v = input.e[j][r];
      if (v !== 0 && v !== 1) {
        w.push(`Eligibility for repair type ${j}, station ${r} must be 0 or 1.`);
      }
    }
  }



  /* ---------- Rule 3: at least one eligible station per repair type ---------- */
  for (const j in input.e) {
    const row = Object.values(input.e[j]);
    if (row.every(v => v !== 1)) {
      w.push(`Repair type ${j} has no eligible repair station.`);
    }
  }

  /* ---------- Rule 4: numeric & non-negative values ---------- */
  (["T", "I", "ST", "OV_limit"] as const).forEach(field => {
    const obj = input[field];
    if (!obj) return;
    for (const [k, v] of Object.entries(obj)) {
      if (isNaN(v))  w.push(`${field} value for ${k} is not a number.`);
      if (v < 0)     w.push(`${field} value for ${k} is negative.`);
    }
  });

  /* ---------- Rule 5: every station in d/e appears in ST ---------- */
  const knownStations = new Set(Object.keys(input.ST));
  const checkMatrix = (mat: Record<string, Record<string, any>>, name: string) => {
    for (const j in mat) {
      for (const r in mat[j]) {
        if (!knownStations.has(r)) {
          w.push(`Station ${r} used in ${name} is missing in ST.`);
        }
      }
    }
  };


    /* ---------- Rule 6: Repair type demand vs. eligible station capacity ---------- */
  const repairTypes = Object.keys(input.d[Object.keys(input.d)[0]]); // infer from one row
  for (const r of repairTypes) {
    // 1. Sum all durations for repair type r
    let totalDemand = 0;
    for (const j in input.d) {
      const dur = input.d[j][r];
      if (!isNaN(dur)) totalDemand += dur;
    }

    // 2. Get eligible stations from e[r]
    const eligibleStations = Object.entries(input.e[r] || {})
      .filter(([, v]) => v === 1)
      .map(([s]) => s);

    // 3. Sum ST + OV_limit across eligible stations
    let totalCapacity = 0;
    for (const s of eligibleStations) {
      const st = input.ST[s];
      const ot = input.OV_limit?.[s] ?? 0;
      if (!isNaN(st)) totalCapacity += st + ot;
    }

    // 4. Warn if demand > capacity
    if (totalDemand > totalCapacity) {
      w.push(
        `Repair type ${r} requires ${totalDemand} min, but total available capacity from eligible stations is only ${totalCapacity} min.`
      );
    }
  };

  checkMatrix(input.d, "repair duration (d)");
  checkMatrix(input.e, "eligibility (e)");

  return w;
}
