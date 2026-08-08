import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Route$1 } from "./router-Bf-IeJqy.mjs";
import { a as Pill, r as LoadingPanel, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { n as createServerFn } from "./server-C8CkcTPM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DEQn9RB-.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BJD7MP_a.mjs";
import { t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { n as useAuth } from "./use-auth-jlAZb80l.mjs";
import { $ as FlaskConical, C as ShieldAlert, D as ScrollText, Et as ArrowLeft, Q as Gauge, Y as History, pt as ChevronRight, q as LoaderCircle, s as UsersRound, t as X, xt as BrainCircuit, y as Sparkles } from "../_libs/lucide-react.mjs";
import { a as TwinRadar, c as useCountUp, i as SectionTitle, n as Gauge$1, o as clamp, r as MetricBar, s as toneFor, t as ConfidenceChip } from "./twin-visuals-DfoKOEXf.mjs";
import { r as TWIN_MODEL_VERSION } from "./twin-Am3crki7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/twin_._candidateId-D6Gh7ECA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* AI Hiring Digital Twin — server function boundary.
*
* Every twin is generated from real workspace evidence (resume, applications,
* screening breakdowns, interviews, feedback, communication, offers) and
* persisted immutably so every prediction stays reproducible and auditable.
*/
var generateDigitalTwin = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("d7f84ddc9e45f30f3edebec8477cf6a7496fd2ed02f3e66ca409a4f2d13b79fc"));
var SLIDERS = [
	{
		key: "years_experience",
		label: "Years of experience",
		max: 25,
		suffix: " yrs"
	},
	{
		key: "communication",
		label: "Communication",
		max: 100,
		suffix: ""
	},
	{
		key: "leadership",
		label: "Leadership",
		max: 100,
		suffix: ""
	},
	{
		key: "technical",
		label: "Technical skill",
		max: 100,
		suffix: ""
	},
	{
		key: "education_level",
		label: "Education level",
		max: 5,
		suffix: ""
	},
	{
		key: "certifications",
		label: "Certifications",
		max: 10,
		suffix: ""
	}
];
function TwinDetail() {
	const { candidateId } = Route$1.useParams();
	const qc = useQueryClient();
	const { canWrite } = useAuth();
	const [explain, setExplain] = (0, import_react.useState)(null);
	const [showHistory, setShowHistory] = (0, import_react.useState)(false);
	const [simMode, setSimMode] = (0, import_react.useState)(false);
	const [scenario, setScenario] = (0, import_react.useState)({});
	const { data, isLoading } = useQuery({
		queryKey: ["twin", candidateId],
		queryFn: async () => {
			const [{ data: candidate, error }, { data: twins, error: tErr }, { data: apps }] = await Promise.all([
				supabase.from("candidates").select("*").eq("id", candidateId).maybeSingle(),
				supabase.from("candidate_twins").select("*").eq("candidate_id", candidateId).order("created_at", { ascending: false }),
				supabase.from("applications").select("id, stage, status, match_score, job:jobs(id,title,department,location,salary_min,salary_max)").eq("candidate_id", candidateId).order("created_at", { ascending: false })
			]);
			if (error) throw new Error(error.message);
			if (tErr) throw new Error(tErr.message);
			return {
				candidate,
				twins: twins ?? [],
				apps: apps ?? []
			};
		}
	});
	const baseline = (0, import_react.useMemo)(() => (data?.twins ?? []).find((t) => !t.is_simulation) ?? null, [data]);
	const simulation = (0, import_react.useMemo)(() => (data?.twins ?? []).find((t) => t.is_simulation) ?? null, [data]);
	const twin = simMode && simulation ? simulation : baseline;
	const run = useMutation({
		mutationFn: async (opts) => generateDigitalTwin({ data: {
			candidateId,
			...opts.simulation ? {
				scenario,
				simulation: true
			} : {}
		} }),
		onSuccess: (_r, v) => {
			toast.success(v.simulation ? "Simulation complete — predictions re-forecast" : "Digital Twin generated");
			if (v.simulation) setSimMode(true);
			qc.invalidateQueries({ queryKey: ["twin", candidateId] });
			qc.invalidateQueries({ queryKey: ["twin-index"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const confidence = useCountUp(clamp(twin?.overall_confidence ?? 0));
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 6,
		label: "Loading Digital Twin…"
	});
	if (!data?.candidate) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "twin-card p-6 text-sm",
		children: "Candidate not found."
	});
	const c = data.candidate;
	const latestApp = data.apps[0] ?? null;
	const dna = twin?.dna ?? [];
	const predictions = twin?.predictions ?? [];
	const retention = twin?.retention ?? {};
	const burnout = twin?.burnout ?? {};
	const chemistry = twin?.team_chemistry ?? {};
	const salary = twin?.salary ?? {};
	const risks = twin?.risk ?? [];
	const initials = String(c.full_name ?? "?").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
	const baselineValue = (key) => (baseline?.predictions ?? []).find((p) => p.key === key)?.value;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/twin",
			className: "focus-ring mb-4 inline-flex items-center gap-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), "All digital twins"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "twin-card relative mb-6 overflow-hidden p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 opacity-[0.16]",
				style: {
					backgroundImage: "var(--gradient-twin)",
					backgroundSize: "220% 220%"
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-wrap items-start gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-20 shrink-0 place-items-center rounded-2xl font-display text-xl font-semibold",
						style: {
							backgroundImage: "var(--gradient-twin)",
							color: "var(--primary-foreground)"
						},
						"aria-hidden": true,
						children: initials
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground",
								children: ["AI Hiring Digital Twin · ", TWIN_MODEL_VERSION]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 font-display text-2xl font-semibold tracking-tight",
								children: c.full_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: c.headline || "Role not parsed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-xs sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
										label: "Experience",
										value: `${c.years_experience} years`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
										label: "Location",
										value: c.location || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
										label: "Current company",
										value: Array.isArray(c.work_history) && c.work_history[0]?.company || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
										label: "Target role",
										value: latestApp?.job?.title ?? "—"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col items-end gap-3",
						children: twin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] uppercase tracking-wide text-muted-foreground",
									children: "AI confidence"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-4xl font-semibold twin-gradient-text",
									children: [confidence, "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: [
										"Prediction reliability ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: { color: toneFor(twin.reliability === "high" ? 90 : twin.reliability === "medium" ? 60 : 30) },
											children: humanise(twin.reliability)
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowHistory(true),
								className: "focus-ring inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-surface-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-3.5" }),
									"v",
									twin.version,
									" · history"
								]
							}), canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => run.mutate({ simulation: false }),
								disabled: run.isPending,
								className: "focus-ring inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-surface-2 disabled:opacity-60",
								children: [run.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), "Re-run twin"]
							}) : null]
						})] }) : canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => run.mutate({ simulation: false }),
							disabled: run.isPending,
							className: "twin-gradient-bar focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60",
							children: [run.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "size-4" }), "Generate Digital Twin"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "neutral",
							children: "No twin generated"
						})
					})
				]
			})]
		}),
		!twin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "twin-card p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "mx-auto size-8 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-lg font-semibold",
					children: "No forecast yet"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-2 max-w-xl text-sm text-muted-foreground",
					children: "The twin is inferred from this candidate's resume, screening breakdowns, interview feedback, recruiter communication and your workspace's historical hiring benchmarks. Generate it to see the full forecast."
				}),
				run.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }), " Running inference across every evidence source…"]
				}) : null
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				simulation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "twin-card flex flex-wrap items-center justify-between gap-3 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "A what-if simulation exists for this candidate. Toggle between the recorded baseline and the simulated forecast — both are stored separately and never overwrite each other."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex overflow-hidden rounded-lg border border-border text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSimMode(false),
							className: `px-3 py-1.5 ${!simMode ? "bg-surface-2 font-medium" : ""}`,
							children: ["Baseline v", baseline?.version]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSimMode(true),
							className: `px-3 py-1.5 ${simMode ? "bg-surface-2 font-medium" : ""}`,
							children: ["Simulation v", simulation.version]
						})]
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "twin-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Digital DNA score",
						description: "Ten behavioural and technical dimensions inferred from evidence. The dashed ring is the model's confidence in each dimension."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 lg:grid-cols-[1.1fr_1fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TwinRadar, { data: dna.map((d) => ({
							dimension: d.dimension,
							score: clamp(d.score),
							confidence: clamp(d.confidence)
						})) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2",
							children: dna.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-border/70 bg-surface-2/40 p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: d.dimension,
										value: clamp(d.score)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: clamp(d.confidence) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-[11px] leading-relaxed text-muted-foreground",
										children: d.rationale
									})
								]
							}, d.dimension))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "AI future predictions",
					description: "Fifteen calibrated forecasts. Open any card to inspect the exact features, evidence and decision path behind it."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
					children: predictions.map((p) => {
						const invert = p.key === "Burnout Risk";
						const base = baselineValue(p.key);
						const delta = simMode && typeof base === "number" ? clamp(p.value) - clamp(base) : 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "twin-card twin-card-hover flex flex-col p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-medium",
										children: p.key
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: clamp(p.confidence) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-end gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-3xl font-semibold",
										style: { color: toneFor(clamp(p.value), invert) },
										children: [clamp(p.value), "%"]
									}), delta !== 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mb-1 text-xs font-medium",
										style: { color: delta > 0 ? "var(--success)" : "var(--destructive)" },
										children: [
											delta > 0 ? "+" : "",
											delta,
											" vs baseline"
										]
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
										label: "",
										value: clamp(p.value),
										invert
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 flex-1 text-xs leading-relaxed text-muted-foreground",
									children: p.reasoning
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-1",
									children: (p.evidence ?? []).slice(0, 3).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-1.5 text-[11px] text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: { color: "var(--twin-cyan)" },
											children: "•"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "min-w-0",
											children: e
										})]
									}, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setExplain({
										...p,
										twin
									}),
									className: "focus-ring mt-4 inline-flex items-center gap-1 self-start rounded-md text-xs font-medium twin-gradient-text",
									children: ["View AI reasoning ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
										className: "size-3.5",
										style: { color: "var(--twin-cyan)" }
									})]
								})
							]
						}, p.key);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "twin-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Promotion prediction",
							description: "Forecast progression, with the model's probability for each step."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "relative ml-3 space-y-5 border-l border-border pl-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rise-in relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, { color: "var(--twin-blue)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs uppercase tracking-wide text-muted-foreground",
										children: "Current"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-semibold",
										children: c.headline || latestApp?.job?.title || "Current role"
									})
								]
							}), (twin.promotion_path ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rise-in relative",
								style: { animationDelay: `${(i + 1) * 90}ms` },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, { color: "var(--twin-cyan)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-baseline gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-sm font-semibold",
												children: s.role
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] text-muted-foreground",
												children: [
													"in ~",
													s.eta_years,
													" years"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-medium",
												style: { color: toneFor(clamp(s.probability)) },
												children: [clamp(s.probability), "% likely"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
										children: s.rationale
									})
								]
							}, i))]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "twin-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Career trajectory",
							description: "Each transition explained by the model."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "relative ml-3 space-y-5 border-l border-border pl-6",
							children: (twin.trajectory ?? []).map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rise-in relative",
								style: { animationDelay: `${i * 80}ms` },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, { color: i < 2 ? "var(--muted-foreground)" : "var(--twin-violet)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-baseline gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: "neutral",
												children: humanise(t.stage)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-sm font-semibold",
												children: t.label
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-muted-foreground",
												children: t.period
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
										children: t.explanation
									})
								]
							}, i))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "twin-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Skill evolution",
						description: "Projected growth per skill over the model's horizon, based on demonstrated learning velocity."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-5 md:grid-cols-2",
						children: (twin.skill_evolution ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
							label: `${s.skill} · ${s.horizon_months ?? 24} mo horizon`,
							value: clamp(s.now),
							projected: clamp(s.projected),
							suffix: "",
							note: s.rationale
						}, i))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "twin-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								title: "Retention prediction",
								description: "Likelihood the candidate is still with the company."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-4",
								children: [
									["6 months", retention.six_months],
									["1 year", retention.one_year],
									["2 years", retention.two_years]
								].map(([label, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/70 bg-surface-2/40 p-4 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-display text-2xl font-semibold",
										style: { color: toneFor(clamp(v)) },
										children: [clamp(v), "%"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-muted-foreground",
										children: String(label)
									})]
								}, String(label)))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 space-y-3",
								children: (retention.drivers ?? []).map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: d.factor
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono",
											style: { color: Number(d.impact) >= 0 ? "var(--success)" : "var(--destructive)" },
											children: [Number(d.impact) > 0 ? "+" : "", Math.round(Number(d.impact) || 0)]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "twin-grow h-full rounded-full",
											style: {
												width: `${Math.min(100, Math.abs(Number(d.impact) || 0))}%`,
												background: Number(d.impact) >= 0 ? "var(--success)" : "var(--destructive)"
											}
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-muted-foreground",
										children: d.note
									})
								] }, i))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "twin-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								title: "Burnout analysis",
								description: "Workload and stress exposure modelled from role demands and history.",
								right: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: burnout.level === "low" ? "success" : burnout.level === "high" ? "danger" : "warning",
									children: [humanise(burnout.level ?? "moderate"), " risk"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge$1, {
									value: clamp(burnout.risk),
									label: "Burnout risk",
									invert: true,
									caption: "lower is better"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-[220px] flex-1 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
											label: "Mental workload",
											value: clamp(burnout.mental_workload),
											invert: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
											label: "Context switching",
											value: clamp(burnout.context_switching),
											invert: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
											label: "Stress exposure",
											value: clamp(burnout.stress),
											invert: true
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-xl border border-border/70 bg-surface-2/40 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium",
									children: "Recovery suggestions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1",
									children: (burnout.recovery ?? []).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-1.5 text-[11px] text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: { color: "var(--success)" },
											children: "•"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r })]
									}, i))
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "twin-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								title: "Team chemistry",
								description: "Compatibility with the people already in this workspace.",
								right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, { className: "size-4 text-muted-foreground" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge$1, {
									value: clamp(chemistry.compatibility),
									label: "Compatibility",
									size: 132
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] uppercase tracking-wide text-muted-foreground",
									children: "Best team match"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-semibold",
									children: chemistry.best_match || "—"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 grid gap-4 sm:grid-cols-2",
								children: (chemistry.reasons ?? []).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
									label: r.factor,
									value: clamp(r.score),
									note: r.note
								}, i))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "twin-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								title: "Salary satisfaction",
								description: "Market position, expectation gap and offer dynamics."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [
									["Market value", salary.market_value],
									["Expected", salary.expected],
									["Budget", salary.budget]
								].map(([label, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/70 bg-surface-2/40 p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-base font-semibold",
										children: Number(v) ? `${salary.currency ?? "USD"} ${Number(v).toLocaleString()}` : "—"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-muted-foreground",
										children: String(label)
									})]
								}, String(label)))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap items-center justify-center gap-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge$1, {
										value: clamp(salary.satisfaction),
										label: "Satisfaction",
										size: 132
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge$1, {
										value: clamp(salary.acceptance_probability),
										label: "Offer acceptance",
										size: 132
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] uppercase tracking-wide text-muted-foreground",
											children: "Negotiation difficulty"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg font-semibold",
											style: { color: toneFor(salary.negotiation_difficulty === "low" ? 85 : salary.negotiation_difficulty === "high" ? 25 : 55) },
											children: humanise(salary.negotiation_difficulty ?? "medium")
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-[11px] leading-relaxed text-muted-foreground",
								children: salary.note
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "twin-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Risk analysis",
						description: "Integrity checks across the application. Higher score means higher risk.",
						right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 text-muted-foreground" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 sm:grid-cols-2 xl:grid-cols-5",
						children: risks.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge$1, {
								value: clamp(r.score),
								label: r.factor,
								invert: true,
								size: 132
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-center text-[11px] leading-relaxed text-muted-foreground",
								children: r.note
							})]
						}, i))
					})]
				}),
				canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "twin-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "What-if simulation",
							description: "Move the levers, re-run inference, and compare every prediction against the recorded baseline. Simulations are stored separately and audited.",
							right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "size-4 text-muted-foreground" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-5 md:grid-cols-2 xl:grid-cols-3",
							children: SLIDERS.map((s) => {
								const fallback = s.key === "years_experience" ? Math.round(Number(c.years_experience) || 0) : s.key === "education_level" ? Math.min(5, (Array.isArray(c.education) ? c.education.length : 0) + 1) : s.key === "certifications" ? 0 : clamp(dna.find((d) => s.key === "communication" ? d.dimension === "Communication" : s.key === "leadership" ? d.dimension === "Leadership" : d.dimension === "Technical Skill")?.score ?? 60);
								const value = scenario[s.key] ?? fallback;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: s.key,
										className: "font-medium",
										children: s.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-muted-foreground",
										children: [value, s.suffix]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: s.key,
									type: "range",
									min: 0,
									max: s.max,
									value,
									onChange: (e) => setScenario((prev) => ({
										...prev,
										[s.key]: Number(e.target.value)
									})),
									className: "focus-ring mt-2 w-full accent-[var(--twin-blue)]"
								})] }, s.key);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => run.mutate({ simulation: true }),
								disabled: run.isPending || Object.keys(scenario).length === 0,
								className: "twin-gradient-bar focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50",
								children: [run.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" }), "Run simulation"]
							}), Object.keys(scenario).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setScenario({}),
								className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm hover:bg-surface-2",
								children: "Reset levers"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Adjust at least one lever to run a counterfactual."
							})]
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "twin-card relative overflow-hidden p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0 opacity-[0.1]",
						style: { backgroundImage: "var(--gradient-twin)" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								title: "Recruiter insights",
								description: "The model's plain-language brief for the hiring team."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-4xl whitespace-pre-line text-sm leading-relaxed",
								children: twin.recruiter_summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-[11px] text-muted-foreground",
								children: [
									"Generated ",
									new Date(twin.created_at).toLocaleString(),
									" · model ",
									twin.model,
									" · ",
									TWIN_MODEL_VERSION,
									" · version ",
									twin.version,
									twin.is_simulation ? " · simulation" : ""
								]
							})
						]
					})]
				})
			]
		}),
		explain ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex justify-end bg-background/80 backdrop-blur-sm",
			onClick: () => setExplain(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "twin-card h-full w-full max-w-lg overflow-y-auto rounded-none rounded-l-2xl p-6",
				onClick: (e) => e.stopPropagation(),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-wide text-muted-foreground",
							children: "Explainable AI"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: explain.key
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setExplain(null),
							className: "focus-ring rounded-md p-2",
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-4xl font-semibold",
							style: { color: toneFor(clamp(explain.value), explain.key === "Burnout Risk") },
							children: [clamp(explain.value), "%"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: clamp(explain.confidence) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
						title: "Why the model predicted this",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-muted-foreground",
							children: explain.reasoning
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
						title: "Evidence used",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1.5",
							children: (explain.evidence ?? []).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: { color: "var(--twin-cyan)" },
									children: "•"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: e })]
							}, i))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
						title: "Contributing features",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: (explain.features ?? []).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									style: { color: f.direction === "negative" ? "var(--destructive)" : "var(--success)" },
									children: [
										f.direction === "negative" ? "−" : "+",
										Math.round((Number(f.weight) || 0) * 100),
										"%"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "twin-grow h-full rounded-full",
									style: {
										width: `${Math.min(100, (Number(f.weight) || 0) * 100)}%`,
										background: f.direction === "negative" ? "var(--destructive)" : "var(--success)"
									}
								})
							})] }, i))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
						title: "Decision path",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "relative ml-2 space-y-3 border-l border-border pl-5",
							children: (explain.decision_path ?? []).map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "relative text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
									color: "var(--twin-blue)",
									small: true
								}), step]
							}, i))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Block, {
						title: "Inference record",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-2 gap-y-2 text-[11px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
									label: "Model",
									value: explain.twin.model
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
									label: "Model version",
									value: TWIN_MODEL_VERSION
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
									label: "Twin version",
									value: `v${explain.twin.version}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
									label: "Timestamp",
									value: new Date(explain.twin.created_at).toLocaleString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
									label: "Input features",
									value: `${explain.twin.inputs?.applications ?? 0} applications · ${explain.twin.inputs?.interviews ?? 0} interviews · ${explain.twin.inputs?.skills ?? 0} skills`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
									label: "Mode",
									value: explain.twin.is_simulation ? "What-if simulation" : "Baseline"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/audit",
							className: "focus-ring mt-3 inline-flex items-center gap-1.5 rounded-md text-xs twin-gradient-text",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, {
								className: "size-3.5",
								style: { color: "var(--twin-cyan)" }
							}), "Open the immutable audit trail"]
						})]
					})
				]
			})
		}) : null,
		showHistory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex justify-end bg-background/80 backdrop-blur-sm",
			onClick: () => setShowHistory(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "twin-card h-full w-full max-w-md overflow-y-auto rounded-none rounded-l-2xl p-6",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Prediction history"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setShowHistory(false),
						className: "focus-ring rounded-md p-2",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-3",
					children: data.twins.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-border/70 bg-surface-2/40 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium",
									children: [
										"v",
										t.version,
										" ",
										t.is_simulation ? "· simulation" : "· baseline"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: clamp(t.overall_confidence) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: [
									new Date(t.created_at).toLocaleString(),
									" · ",
									t.model,
									" · ",
									humanise(t.reliability),
									" reliability"
								]
							}),
							Object.keys(t.scenario ?? {}).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-[11px] text-muted-foreground",
								children: [
									"Levers:",
									" ",
									Object.entries(t.scenario).map(([k, v]) => `${k.replace(/_/g, " ")} ${v}`).join(", ")
								]
							}) : null
						]
					}, t.id))
				})]
			})
		}) : null
	] });
}
function Fact({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-[10px] uppercase tracking-wide text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-0.5 truncate text-xs font-medium",
		children: value
	})] });
}
function Block({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
			children: title
		}), children]
	});
}
function Dot({ color, small = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `absolute rounded-full ring-4 ring-background ${small ? "size-2 -left-[25px] top-1.5" : "size-2.5 -left-[31px] top-1.5"}`,
		style: { background: color },
		"aria-hidden": true
	});
}
//#endregion
export { TwinDetail as component };
