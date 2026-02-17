"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePostSolve } from "@/lib/usePostSolve";
import { DEFAULT_INPUT } from "@/lib/defaultInput";
import OneDTable from "@/components/OneDTable";
import TwoDTable from "@/components/TwoDTable";
import { InputPayload } from "@/types";
import { validateLive } from "@/lib/validateInput";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

type TabId = "optimizer" | "details";

function ProjectDetailsTab() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-900 to-blue-900 p-6 text-white shadow-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-blue-200">
          Decision Analytics Journal (2026)
        </p>
        <h2 className="mt-2 text-2xl font-semibold leading-tight">
          A multi-objective open shop model for optimizing scheduling in
          automotive repair shops
        </h2>
        <p className="mt-3 max-w-4xl text-sm text-slate-100">
          This project presents a bi-objective scheduling framework for
          automotive repair centers, balancing customer waiting performance and
          station-level operational efficiency.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link
            href="https://www.sciencedirect.com/science/article/pii/S277266222600010X"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-blue-200/40 bg-white/10 px-3 py-1 hover:bg-white/20"
          >
            Article
          </Link>
          <Link
            href="https://doi.org/10.1016/j.dajour.2026.100682"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-blue-200/40 bg-white/10 px-3 py-1 hover:bg-white/20"
          >
            DOI: 10.1016/j.dajour.2026.100682
          </Link>
          <Link
            href="https://milp.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-blue-200/40 bg-white/10 px-3 py-1 hover:bg-white/20"
          >
            Web App
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Optimization Objective Z2
          </h3>
          <p className="mt-2 text-sm text-slate-700">
            Minimize total flow time to reduce how long cars remain in the
            repair system, improving customer-facing service performance.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Optimization Objective Z1
          </h3>
          <p className="mt-2 text-sm text-slate-700">
            Minimize idle and overtime costs to improve station utilization and
            reduce labor inefficiencies.
          </p>
        </article>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-base font-semibold text-slate-900">
            Methodology Highlights
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
            <li>
              MILP open shop model for exact optimization on small-to-medium
              instances.
            </li>
            <li>
              Modified NSGA-II with a station-sequence chromosome and
              feasibility-aware decoding for larger cases.
            </li>
            <li>
              OR-Tools based scheduling engine for web visualization and Gantt
              chart generation.
            </li>
            <li>
              Validation on real repair-shop data from a major automotive
              center in Iran.
            </li>
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-base font-semibold text-slate-900">
            Result Highlights
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
            <li>About 42% reduction in total car flow time.</li>
            <li>About 47% reduction in station idle and overtime costs.</li>
            <li>
              Across five real workdays: 46.8% average cost reduction and 41.8%
              average flow-time reduction.
            </li>
          </ul>
        </article>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">
          Trade-off Analysis (Instance 1)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          For a day with 28 cars and 49 repair procedures, the manual schedule
          produced a total idle/overtime cost of $469 and a total flow time of
          6188 minutes. The NSGA-II solution improved these values to $267 and
          3925 minutes. Using
          {" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
            OFI = (|Optimal - Normal| / Normal) * 100
          </code>
          {" "}
          this corresponds to approximately 43% cost improvement and about 37%
          flow-time improvement.
        </p>
      </article>

      <div className="space-y-5">
        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <figcaption className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
            Graphical Abstract
          </figcaption>
          <div className="p-4">
            <Image
              src="/Slide1.PNG"
              alt="Graphical abstract of the multi-objective scheduling framework"
              width={1600}
              height={900}
              className="h-auto w-full rounded-lg border border-slate-200"
            />
          </div>
        </figure>

        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <figcaption className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
            Trade-off Curve (Figure 10)
          </figcaption>
          <div className="p-4">
            <Image
              src="/figure-10.PNG"
              alt="Trade-off curve between flow time and idle/overtime cost"
              width={1600}
              height={900}
              className="h-auto w-full rounded-lg border border-slate-200"
            />
          </div>
        </figure>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">Authors</h3>
        <p className="mt-2 text-sm text-slate-700">
          Mohammad Behbahani (Corresponding), Reza Izadbakhsh, Hamidreza
          Izadbakhsh
        </p>
        <h3 className="mt-5 text-base font-semibold text-slate-900">
          Citation
        </h3>
        <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">
{`@article{behbahani2026multiobjective,
  title={A multi-objective open shop model for optimizing scheduling in automotive repair shops},
  author={Behbahani, Mohammad and Izadbakhsh, Reza and Izadbakhsh, Hamidreza},
  journal={Decision Analytics Journal},
  volume={100682},
  year={2026},
  doi={10.1016/j.dajour.2026.100682}
}`}
        </pre>
      </article>

      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        For more information, see
        {" "}
        <Link
          href="https://www.oploy.eu/scheduling/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline decoration-blue-500 underline-offset-4"
        >
          oploy.eu/scheduling
        </Link>
        .
      </div>
    </section>
  );
}

export default function Home() {
  const { figure, stats, loading, error, warning, submit } = usePostSolve();
  const [input, setInput] = useState<InputPayload>(
    structuredClone(DEFAULT_INPUT)
  );
  const [activeTab, setActiveTab] = useState<TabId>("optimizer");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [showTrial, setShowTrial] = useState(false);

  const set1D =
    (key: "T" | "I" | "ST" | "OV_limit") => (k: string, v: number) =>
      setInput({ ...input, [key]: { ...input[key], [k]: v } });

  useEffect(() => {
    const nextWarnings = validateLive(input);
    setWarnings(nextWarnings);
  }, [input]);

  useEffect(() => {
    let id: ReturnType<typeof setInterval> | null = null;

    if (loading) {
      setElapsed(0);
      setShowTrial(true);
      id = setInterval(() => setElapsed((t) => t + 1), 1000);
    } else {
      setShowTrial(false);
    }

    return () => {
      if (id) {
        clearInterval(id);
      }
    };
  }, [loading]);

  const set2D = (mat: "d" | "e") => (row: string, col: string, v: number) =>
    setInput({
      ...input,
      [mat]: {
        ...input[mat],
        [row]: { ...input[mat][row], [col]: v },
      },
    });

  const totalOvertimeCost = stats
    ? Object.entries(stats).reduce(
        (sum, [st, [ov, ,]]) => sum + ov * (input.T[st] ?? 0),
        0
      )
    : 0;

  const totalIdleCost = stats
    ? Object.entries(stats).reduce(
        (sum, [st, [, idle]]) => sum + idle * (input.I[st] ?? 0),
        0
      )
    : 0;

  const totalCost = totalOvertimeCost + totalIdleCost;
  const overtimeCostShare =
    totalCost > 0 ? (totalOvertimeCost / totalCost) * 100 : 0;
  const idleCostShare = totalCost > 0 ? (totalIdleCost / totalCost) * 100 : 0;

  function run() {
    submit(input);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4">
      <header className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:gap-0">
        <h1 className="px-2 text-center text-2xl font-bold text-slate-800">
          Web-Based Repair Shop Scheduling Tool
        </h1>

        <div className="flex-shrink-0">
          <Link
            href="https://developers.google.com/optimization"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit OR-Tools"
          >
            <Image
              src="/ortoolsb.svg"
              alt="OR-Tools logo"
              width={128}
              height={32}
              className="h-8 w-auto transition-opacity duration-150 hover:opacity-80"
            />
          </Link>
        </div>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-1 shadow-sm">
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("optimizer")}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              activeTab === "optimizer"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:bg-white/70"
            }`}
          >
            Scheduler Tool
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("details")}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              activeTab === "details"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:bg-white/70"
            }`}
          >
            Project Details
          </button>
        </div>
      </div>

      {activeTab === "details" ? (
        <ProjectDetailsTab />
      ) : (
        <>
          <div className="rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-center shadow-sm">
            <h2 className="text-base leading-relaxed text-slate-800">
              <strong className="mb-1 block text-lg">
                This demo evaluates only the idle/overtime objective (Z1).
              </strong>
              Flow-time minimization (Z2) is not included in this interface.
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-4">
            <OneDTable
              label="Overtime cost ($/min)"
              data={input.T}
              onChange={set1D("T")}
            />
            <OneDTable
              label="Idle-time cost ($/min)"
              data={input.I}
              onChange={set1D("I")}
            />
            <OneDTable
              label="Shift length (min)"
              data={input.ST}
              onChange={set1D("ST")}
            />
            <OneDTable
              label="Max overtime (min)"
              data={input.OV_limit ?? {}}
              onChange={(k, v) =>
                setInput({
                  ...input,
                  OV_limit: { ...(input.OV_limit ?? {}), [k]: v },
                })
              }
            />
          </div>

          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <TwoDTable
              label="Repair duration (min)"
              rowLabel="rows: cars"
              colLabel="columns: repair types"
              data={input.d}
              onChange={set2D("d")}
            />
            <TwoDTable
              label="Station eligibility (0 = no, 1 = yes)"
              rowLabel="rows: repair types"
              colLabel="columns: stations"
              data={input.e}
              onChange={set2D("e")}
            />
          </div>

          {warnings.length > 0 && (
            <div className="mt-2 space-y-1">
              {warnings.map((item, i) => (
                <div
                  key={i}
                  className="rounded border-l-4 border-yellow-500 bg-yellow-100 p-2 text-sm text-yellow-800"
                >
                  Warning: {item}
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex justify-between gap-3">
            <button
              className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-60"
              disabled={loading}
              onClick={run}
            >
              {loading ? `Running... ${elapsed}s` : "Run optimization"}
            </button>

            {showTrial && (
              <p className="mt-1 text-lg text-slate-600">
                Running on trial limited server.
              </p>
            )}

            <button
              className="rounded bg-slate-300 px-4 py-2 text-slate-900 hover:bg-slate-400"
              onClick={() => {
                setInput(structuredClone(DEFAULT_INPUT));
                setWarnings([]);
              }}
            >
              Reset to default
            </button>
          </div>

          {warning && (
            <p
              className="rounded border-l-4 border-yellow-500 bg-yellow-100 p-2 font-medium text-yellow-800"
              dangerouslySetInnerHTML={{ __html: warning }}
            />
          )}

          {error && (
            <p
              className="rounded border-l-4 border-yellow-500 bg-yellow-100 p-2 font-medium text-red-600"
              dangerouslySetInnerHTML={{ __html: error }}
            />
          )}

          {stats && (
            <div
              id="input-section"
              className="space-y-4 rounded bg-slate-100 p-4 text-slate-900"
            >
              <ul className="space-y-2">
                {Object.entries(stats).map(([st, [ot, idle, cost]]) => {
                  const totalMinutes = ot + idle || 1;

                  return (
                    <li key={st} className="flex gap-4">
                      <div className="w-1/2 text-sm">
                        <span className="font-medium">Station {st}:</span>{" "}
                        overtime {ot} min, idle time {idle} min, station cost $
                        {cost.toFixed(2)}
                      </div>

                      <div className="flex w-1/2 items-center justify-between gap-2">
                        <div className="w-[40px] text-left text-sm font-medium text-teal-600">
                          Over
                        </div>

                        <div className="relative flex h-5 flex-grow items-center overflow-hidden rounded bg-slate-300 text-xs font-medium text-white">
                          <div
                            className="flex h-full items-center justify-center"
                            style={{
                              width: `${(ot / totalMinutes) * 100}%`,
                              backgroundColor: "rgba(75,192,192,0.5)",
                            }}
                          >
                            {ot > 0 && (
                              <span className="px-1 text-teal-900">{ot}m</span>
                            )}
                          </div>
                          <div
                            className="flex h-full items-center justify-center"
                            style={{
                              width: `${(idle / totalMinutes) * 100}%`,
                              backgroundColor: "rgba(160,160,160,0.5)",
                            }}
                          >
                            {idle > 0 && (
                              <span className="px-1 text-slate-800">{idle}m</span>
                            )}
                          </div>
                        </div>
                        <div className="w-[40px] text-right text-sm font-medium text-slate-600">
                          Idle
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex gap-4 border-t border-slate-300 pt-4">
                <div className="w-1/2 space-y-1 text-sm">
                  <h2 className="text-lg font-semibold">Totals</h2>
                  <p>Total overtime cost: ${totalOvertimeCost.toFixed(2)}</p>
                  <p>Total idle time cost: ${totalIdleCost.toFixed(2)}</p>
                  <p className="font-bold">Total cost: ${totalCost.toFixed(2)}</p>
                </div>

                <div className="flex w-1/2 items-center justify-between gap-2">
                  <div className="w-[40px] text-left font-semibold text-teal-600">
                    Over
                  </div>

                  <div className="relative flex h-10 flex-grow items-center overflow-hidden rounded bg-slate-300 font-semibold text-white">
                    <div
                      className="flex h-full items-center justify-center"
                      style={{
                        width: `${overtimeCostShare}%`,
                        backgroundColor: "rgba(75,192,192,0.5)",
                      }}
                    >
                      <span className="px-1 text-teal-900">
                        {totalOvertimeCost.toFixed(0)}$
                      </span>
                    </div>
                    <div
                      className="flex h-full items-center justify-center"
                      style={{
                        width: `${idleCostShare}%`,
                        backgroundColor: "rgba(160,160,160,0.5)",
                      }}
                    >
                      <span className="px-1 text-slate-800">
                        {totalIdleCost.toFixed(0)}$
                      </span>
                    </div>
                  </div>
                  <div className="w-[40px] text-right font-semibold text-slate-600">
                    Idle
                  </div>
                </div>
              </div>
            </div>
          )}

          {figure && (
            <div className="mt-6 space-y-4 rounded p-4 text-slate-900">
              <h2 className="border-b pb-2 text-lg font-semibold">
                Schedule Chart
              </h2>
              <Plot
                data={figure.data}
                layout={figure.layout}
                style={{ width: "100%", height: "100%" }}
                config={{ responsive: true, displayModeBar: false }}
              />
            </div>
          )}
        </>
      )}
    </main>
  );
}
