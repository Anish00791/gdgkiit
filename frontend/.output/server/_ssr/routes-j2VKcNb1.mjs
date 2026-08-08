import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { D as ScrollText, O as ScanLine, S as ShieldCheck, Tt as ArrowRight, Z as Gavel, n as Workflow, nt as FileSearch, o as Users, xt as BrainCircuit, y as Sparkles, yt as CalendarClock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-j2VKcNb1.js
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		icon: ScanLine,
		title: "Ingest",
		body: "PDF, DOCX and scanned resumes parsed into structured profiles with OCR fallback and duplicate detection."
	},
	{
		icon: BrainCircuit,
		title: "Screen",
		body: "A hybrid agent scores every candidate: deterministic rules plus embedding similarity, narrated in plain English."
	},
	{
		icon: ShieldCheck,
		title: "Approve",
		body: "Nothing moves without a human. Approve, reject, re-rank or comment — every override is captured."
	},
	{
		icon: CalendarClock,
		title: "Interview",
		body: "Multi-round scheduling, generated meeting links and question guides built from the JD and the resume."
	},
	{
		icon: Gavel,
		title: "Offer",
		body: "Multi-level offer approvals with drafted, human-approved candidate communications."
	},
	{
		icon: ScrollText,
		title: "Audit",
		body: "Every agent decision and human override is written to an immutable, filterable trail."
	}
];
var FEATURES = [
	{
		icon: FileSearch,
		title: "Semantic talent search",
		body: "Ask for “senior Rust engineer with payments experience” and search meaning, not keywords."
	},
	{
		icon: Workflow,
		title: "Explainable ranking",
		body: "Weighted component scores with per-component rationale — never an opaque number."
	},
	{
		icon: Users,
		title: "Role-based access",
		body: "Administrators, recruiters, hiring managers and viewers with database-enforced permissions."
	},
	{
		icon: Sparkles,
		title: "Recruiter copilot",
		body: "A chat assistant grounded in your live pipeline data, not generic advice."
	}
];
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none fixed inset-0 -z-10 aurora-bg" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-9 place-items-center rounded-xl text-sm font-bold",
						style: {
							backgroundImage: "var(--gradient-primary)",
							color: "var(--primary-foreground)"
						},
						children: "HF"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-base font-semibold",
						children: "HireFlow AI"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					className: "focus-ring rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-primary/50",
					children: "Sign in"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-6xl px-6 pb-20 pt-12 sm:pt-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rise-in max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3" }), "Track A · Business process automation"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-6 font-display text-4xl font-semibold leading-[1.08] sm:text-6xl",
							children: [
								"Recruitment that runs itself —",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "under human command."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg",
							children: "HireFlow AI automates the eleven manual steps between a job post and a signed offer, while keeping a recruiter in control of every consequential decision. Traceable, explainable, auditable."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-9 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/auth",
								className: "focus-ring group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5",
								style: {
									backgroundImage: "var(--gradient-primary)",
									color: "var(--primary-foreground)",
									boxShadow: "var(--shadow-glow)"
								},
								children: ["Launch the workspace", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-0.5" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#workflow",
								className: "focus-ring rounded-xl border border-border bg-surface px-6 py-3 text-sm font-medium transition-colors hover:border-primary/40",
								children: "See the workflow"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-16 grid gap-4 sm:grid-cols-3",
					children: [
						["11", "automated workflow stages"],
						["100%", "AI decisions logged & reversible"],
						["0", "candidates advanced without approval"]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-display text-3xl font-semibold text-gradient",
							children: value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-muted-foreground",
							children: label
						})]
					}, label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "workflow",
				className: "mx-auto max-w-6xl px-6 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold sm:text-3xl",
						children: "The agentic pipeline"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-muted-foreground",
						children: "Six stages, each with an explicit hand-off between the agent and the human who owns the outcome."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3",
						children: STEPS.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "panel lift p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-10 place-items-center rounded-xl bg-primary/12 text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(step.icon, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs text-muted-foreground",
										children: ["0", i + 1]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-display text-lg font-semibold",
									children: step.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted-foreground",
									children: step.body
								})
							]
						}, step.title))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-6xl px-6 py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: FEATURES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "panel flex gap-4 p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-semibold",
							children: f.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
							children: f.body
						})] })]
					}, f.title))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mx-auto max-w-6xl px-6 py-12 text-xs text-muted-foreground hairline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" HireFlow AI — built for auditable hiring."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						className: "focus-ring rounded text-foreground hover:text-primary",
						children: "Sign in →"
					})]
				})
			})
		]
	});
}
//#endregion
export { Landing as component };
