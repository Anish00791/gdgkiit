import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as Route } from "./router-Bf-IeJqy.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState } from "./ui-kit-8AXO-XKI.mjs";
import { X as GitCompare, mt as ChevronDown, o as Users, u as Trophy, xt as BrainCircuit } from "../_libs/lucide-react.mjs";
import { a as PolarGrid, i as PolarRadiusAxis, n as Radar, o as ResponsiveContainer, r as PolarAngleAxis, s as Legend, t as RadarChart } from "../_libs/recharts+[...].mjs";
import { i as SectionTitle, o as clamp, r as MetricBar, s as toneFor, t as ConfidenceChip } from "./twin-visuals-DfoKOEXf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/twin_.compare-D1k_SpU9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Multi-candidate Digital Twin comparison.
*
* Ranks every candidate that has a persisted (non-simulation) Digital Twin by a
* chosen predictive metric and explains the differences side by side using the
* stored rationale, evidence and confidence of each prediction.
*/
var SERIES_COLORS = [
	"var(--twin-blue)",
	"var(--primary)",
	"var(--twin-violet)",
	"var(--twin-cyan)"
];
var MAX_SELECTION = 4;
/** Metrics a recruiter can rank the pool by. `invert` = lower is better. */
var RANK_METRICS = [
	{
		key: "Long-Term Value",
		label: "Long-term value",
		from: "prediction"
	},
	{
		key: "Retention Probability",
		label: "Retention probability",
		from: "prediction"
	},
	{
		key: "Promotion Probability",
		label: "Promotion probability",
		from: "prediction"
	},
	{
		key: "Leadership Potential",
		label: "Leadership potential",
		from: "prediction"
	},
	{
		key: "Culture Fit",
		label: "Culture fit",
		from: "prediction"
	},
	{
		key: "Innovation Potential",
		label: "Innovation potential",
		from: "prediction"
	},
	{
		key: "Burnout Risk",
		label: "Burnout risk (lower is better)",
		invert: true,
		from: "prediction"
	},
	{
		key: "__dna",
		label: "Digital DNA average",
		from: "derived"
	},
	{
		key: "__confidence",
		label: "Model confidence",
		from: "derived"
	}
];
var pred = (t, key) => (t.predictions ?? []).find((p) => p.key === key);
function dnaAverage(t) {
	const list = t.dna ?? [];
	if (!list.length) return 0;
	return Math.round(list.reduce((s, d) => s + clamp(d.score), 0) / list.length);
}
function metricValue(t, key) {
	if (key === "__dna") return dnaAverage(t);
	if (key === "__confidence") return clamp(t.overall_confidence);
	return clamp(pred(t, key)?.value ?? 0);
}
function TwinCompare() {
	const { ids, metric } = Route.useSearch();
	const navigate = useNavigate();
	const [openRow, setOpenRow] = (0, import_react.useState)(null);
	const { data, isLoading } = useQuery({
		queryKey: ["twin-compare"],
		queryFn: async () => {
			const [{ data: candidates, error }, { data: twins, error: tErr }] = await Promise.all([supabase.from("candidates").select("id, full_name, headline, years_experience").order("created_at", { ascending: false }).limit(300), supabase.from("candidate_twins").select("*").eq("is_simulation", false).order("created_at", { ascending: false }).limit(300)]);
			if (error) throw new Error(error.message);
			if (tErr) throw new Error(tErr.message);
			const latest = /* @__PURE__ */ new Map();
			for (const t of twins ?? []) if (!latest.has(t.candidate_id)) latest.set(t.candidate_id, t);
			return (candidates ?? []).filter((c) => latest.has(c.id)).map((c) => ({
				id: c.id,
				name: c.full_name,
				headline: c.headline,
				years: Number(c.years_experience ?? 0),
				twin: latest.get(c.id)
			}));
		}
	});
	const pool = data ?? [];
	const activeMetric = RANK_METRICS.find((m) => m.key === metric) ?? RANK_METRICS[0];
	const ranked = (0, import_react.useMemo)(() => {
		return [...pool].sort((a, b) => {
			const av = metricValue(a.twin, activeMetric.key);
			const bv = metricValue(b.twin, activeMetric.key);
			return activeMetric.invert ? av - bv : bv - av;
		});
	}, [pool, activeMetric]);
	const selectedIds = (0, import_react.useMemo)(() => {
		const explicit = ids.split(",").map((s) => s.trim()).filter(Boolean).filter((id) => pool.some((p) => p.id === id));
		if (explicit.length) return explicit.slice(0, MAX_SELECTION);
		return ranked.slice(0, Math.min(3, ranked.length)).map((r) => r.id);
	}, [
		ids,
		pool,
		ranked
	]);
	const selected = selectedIds.map((id) => pool.find((p) => p.id === id)).filter((x) => Boolean(x));
	const setSelection = (next) => navigate({
		to: "/twin/compare",
		search: (prev) => ({
			...prev,
			ids: next.join(",")
		}),
		replace: true
	});
	const toggle = (id) => {
		if (selectedIds.includes(id)) {
			if (selectedIds.length <= 2) return;
			setSelection(selectedIds.filter((s) => s !== id));
		} else setSelection([...selectedIds, id].slice(0, MAX_SELECTION));
	};
	const dimensions = (0, import_react.useMemo)(() => {
		const set = [];
		for (const e of selected) for (const d of e.twin.dna ?? []) if (!set.includes(d.dimension)) set.push(d.dimension);
		return set;
	}, [selected]);
	const radarData = (0, import_react.useMemo)(() => dimensions.map((dim) => {
		const row = { dimension: dim };
		for (const e of selected) row[e.name] = clamp((e.twin.dna ?? []).find((d) => d.dimension === dim)?.score ?? 0);
		return row;
	}), [dimensions, selected]);
	const predictionKeys = (0, import_react.useMemo)(() => {
		const set = [];
		for (const e of selected) for (const p of e.twin.predictions ?? []) if (!set.includes(p.key)) set.push(p.key);
		return set;
	}, [selected]);
	/** Biggest explainable gaps between the leader and the rest of the shortlist. */
	const differentiators = (0, import_react.useMemo)(() => {
		if (selected.length < 2) return [];
		const leader = selected[0];
		const rows = [];
		for (const key of predictionKeys) {
			const values = selected.map((e) => ({
				e,
				p: pred(e.twin, key)
			})).filter((x) => x.p);
			if (values.length < 2) continue;
			const sorted = [...values].sort((a, b) => clamp(b.p.value) - clamp(a.p.value));
			const top = sorted[0];
			const bottom = sorted[sorted.length - 1];
			const spread = clamp(top.p.value) - clamp(bottom.p.value);
			if (spread < 5) continue;
			rows.push({
				key,
				leaderValue: clamp(pred(leader.twin, key)?.value ?? 0),
				spread,
				winner: top.e.name,
				loser: bottom.e.name,
				reasoning: top.p.reasoning ?? "No rationale recorded.",
				counter: bottom.p.reasoning ?? "No rationale recorded."
			});
		}
		return rows.sort((a, b) => b.spread - a.spread).slice(0, 6);
	}, [selected, predictionKeys]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Predictive intelligence",
		title: "Compare Digital Twins",
		description: "Rank the shortlist on any predicted outcome, then read the exact reasoning, evidence and confidence behind every difference. Only persisted, non-simulated forecasts are compared.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/twin",
			className: "btn-ghost focus-ring",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "size-4" }), "All twins"]
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 5,
		label: "Loading Digital Twin forecasts…"
	}) : pool.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitCompare, { className: "size-6" }),
		title: "Not enough twins to compare",
		description: "Generate a Digital Twin for at least two candidates — comparison uses persisted forecasts so every ranking stays reproducible and auditable."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "twin-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Rank the pool",
						description: `${pool.length} candidates with a persisted twin`
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block",
							children: "Ranking metric"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: activeMetric.key,
							onChange: (e) => navigate({
								to: "/twin/compare",
								search: (prev) => ({
									...prev,
									metric: e.target.value
								}),
								replace: true
							}),
							className: "focus-ring w-64 rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground",
							children: RANK_METRICS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: m.key,
								children: m.label
							}, m.key))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[720px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-left text-[11px] uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "#"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Candidate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: activeMetric.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Δ vs leader"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "DNA avg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Confidence"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Compare"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ranked.map((e, i) => {
							const value = metricValue(e.twin, activeMetric.key);
							const delta = value - metricValue(ranked[0].twin, activeMetric.key);
							const active = selectedIds.includes(e.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border/60",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 text-muted-foreground",
										children: i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
											className: "size-4 text-primary",
											"aria-label": "Top ranked"
										}) : i + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 pr-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/twin/$candidateId",
											params: { candidateId: e.id },
											className: "focus-ring font-medium hover:underline",
											children: e.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-[11px] text-muted-foreground",
											children: e.headline || `${e.years} yrs experience`
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-display text-base font-semibold",
											style: { color: toneFor(value, activeMetric.invert) },
											children: [value, "%"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 text-xs text-muted-foreground",
										children: i === 0 ? "—" : `${delta > 0 ? "+" : ""}${delta} pts`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 pr-3 text-xs",
										children: [dnaAverage(e.twin), "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: Number(e.twin.overall_confidence) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => toggle(e.id),
											"aria-pressed": active,
											className: cn("focus-ring rounded-full border px-3 py-1 text-[11px] font-medium transition-colors", active ? "border-primary/40 bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
											children: active ? "Selected" : "Add"
										})
									})
								]
							}, e.id);
						}) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						"Select 2–",
						MAX_SELECTION,
						" candidates to compare. Ranking reads persisted twin versions only, so results are reproducible and traceable in the audit trail."
					]
				})
			]
		}), selected.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-6" }),
			title: "Pick at least two candidates",
			description: "Add candidates from the ranking table to build the side-by-side comparison."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("grid gap-4", selected.length >= 3 ? "lg:grid-cols-3" : "sm:grid-cols-2"),
				children: selected.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "twin-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-1 inline-block size-2 rounded-full",
										style: { background: SERIES_COLORS[i % SERIES_COLORS.length] },
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-display text-sm font-semibold",
										children: e.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs text-muted-foreground",
										children: e.headline || "No headline parsed"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: e.twin.reliability === "high" ? "success" : e.twin.reliability === "low" ? "warning" : "accent",
								children: ["v", e.twin.version]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 line-clamp-4 text-xs leading-relaxed text-muted-foreground",
							children: e.twin.recruiter_summary || "No recruiter summary recorded."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: Number(e.twin.overall_confidence) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/twin/$candidateId",
								params: { candidateId: e.id },
								className: "focus-ring text-xs font-medium twin-gradient-text",
								children: "Open twin →"
							})]
						})
					]
				}, e.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "twin-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Digital DNA overlay",
						description: "Each axis is a modelled competency dimension, scored 0–100"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[380px] w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
								data: radarData,
								outerRadius: "74%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "var(--border)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
										dataKey: "dimension",
										tick: {
											fill: "var(--muted-foreground)",
											fontSize: 11
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarRadiusAxis, {
										domain: [0, 100],
										tick: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
									selected.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
										name: e.name,
										dataKey: e.name,
										stroke: SERIES_COLORS[i % SERIES_COLORS.length],
										strokeWidth: 2,
										fill: SERIES_COLORS[i % SERIES_COLORS.length],
										fillOpacity: .12,
										isAnimationActive: true,
										animationDuration: 900
									}, e.id))
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid gap-2 sm:grid-cols-2",
						children: dimensions.map((dim) => {
							const sorted = [...selected.map((e) => ({
								name: e.name,
								v: clamp((e.twin.dna ?? []).find((d) => d.dimension === dim)?.score ?? 0),
								rationale: (e.twin.dna ?? []).find((d) => d.dimension === dim)?.rationale ?? ""
							}))].sort((a, b) => b.v - a.v);
							return {
								dim,
								spread: sorted[0].v - sorted[sorted.length - 1].v,
								top: sorted[0]
							};
						}).sort((a, b) => b.spread - a.spread).slice(0, 4).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border/60 bg-surface-2/60 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium",
								children: [
									row.dim,
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-primary",
										children: [
											row.top.name,
											" leads by ",
											row.spread,
											" pts"
										]
									})
								]
							}), row.top.rationale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
								children: row.top.rationale
							}) : null]
						}, row.dim))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "twin-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Prediction matrix",
					description: "Best value per row is highlighted — expand a row for each candidate's reasoning and evidence"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[680px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-left text-[11px] uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Prediction"
								}),
								selected.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: e.name
								}, e.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Spread"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-2 w-8" })
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: predictionKeys.map((key) => {
							const invert = key === "Burnout Risk";
							const cells = selected.map((e) => ({
								e,
								p: pred(e.twin, key)
							}));
							const nums = cells.map((c) => clamp(c.p?.value ?? 0));
							const best = invert ? Math.min(...nums) : Math.max(...nums);
							const spread = Math.max(...nums) - Math.min(...nums);
							const open = openRow === key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border/60",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 text-xs",
										children: key
									}),
									cells.map((c) => {
										const v = clamp(c.p?.value ?? 0);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 pr-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: cn("inline-flex items-center gap-2 rounded-md px-2 py-0.5 font-display text-sm font-semibold", v === best && spread > 0 ? "bg-primary/12 text-primary" : ""),
												style: v === best && spread > 0 ? void 0 : { color: toneFor(v, invert) },
												children: [
													v,
													"%",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] font-normal text-muted-foreground",
														children: ["±", 100 - clamp(c.p?.confidence ?? 0)]
													})
												]
											})
										}, c.e.id);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 pr-3 text-xs text-muted-foreground",
										children: [spread, " pts"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setOpenRow(open ? null : key),
											"aria-expanded": open,
											"aria-label": `Explain ${key}`,
											className: "focus-ring rounded-md p-1 text-muted-foreground hover:text-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("size-4 transition-transform", open && "rotate-180") })
										})
									})
								]
							}, key), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
								className: "border-t border-border/40 bg-surface-2/40",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: selected.length + 3,
									className: "p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: cn("grid gap-3", selected.length >= 3 ? "lg:grid-cols-3" : "sm:grid-cols-2"),
										children: cells.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-border/60 p-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-medium",
													children: c.e.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
													children: c.p?.reasoning || "No reasoning recorded for this prediction."
												}),
												(c.p?.evidence ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "mt-2 space-y-1",
													children: (c.p?.evidence ?? []).slice(0, 3).map((ev, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "text-[11px] text-muted-foreground",
														children: ["• ", ev]
													}, idx))
												}) : null
											]
										}, c.e.id))
									})
								})
							}, `${key}-detail`) : null] });
						}) })]
					})
				})]
			}),
			differentiators.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "twin-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Key differentiators",
					description: "Largest explainable gaps across the shortlist, strongest first"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-3 lg:grid-cols-2",
					children: differentiators.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-surface-2/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: d.key
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: "primary",
									children: [d.spread, " pt gap"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-[11px] font-medium text-success",
								children: [
									"Why ",
									d.winner,
									" leads"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] leading-relaxed text-muted-foreground",
								children: d.reasoning
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-[11px] font-medium text-warning",
								children: [
									"Why ",
									d.loser,
									" trails"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] leading-relaxed text-muted-foreground",
								children: d.counter
							})
						]
					}, d.key))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "twin-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Outcome & risk profile",
					description: "Retention curve, burnout, compensation and flagged risks"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("mt-3 grid gap-4", selected.length >= 3 ? "lg:grid-cols-3" : "sm:grid-cols-2"),
					children: selected.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2 rounded-full",
									style: { background: SERIES_COLORS[i % SERIES_COLORS.length] },
									"aria-hidden": true
								}), e.name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: "Retention · 6 months",
										value: clamp(e.twin.retention?.six_months ?? 0)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: "Retention · 1 year",
										value: clamp(e.twin.retention?.one_year ?? 0)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: "Retention · 2 years",
										value: clamp(e.twin.retention?.two_years ?? 0)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: `Burnout risk (${e.twin.burnout?.level ?? "unrated"})`,
										value: clamp(e.twin.burnout?.risk ?? 0),
										invert: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: "Offer acceptance",
										value: clamp(e.twin.salary?.acceptance_probability ?? 0)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-[11px] text-muted-foreground",
								children: [
									"Market ",
									e.twin.salary?.currency ?? "USD",
									" ",
									Number(e.twin.salary?.market_value ?? 0).toLocaleString(),
									" · expects",
									" ",
									Number(e.twin.salary?.expected ?? 0).toLocaleString()
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-1.5",
								children: (e.twin.risk ?? []).slice(0, 4).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: r.level === "high" ? "danger" : r.level === "medium" ? "warning" : "success",
									children: [
										r.factor,
										" ",
										clamp(r.score),
										"%"
									]
								}, r.factor))
							})
						]
					}, e.id))
				})]
			})
		] })]
	})] });
}
//#endregion
export { TwinCompare as component };
