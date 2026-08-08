import { t as supabase } from "./client-CFjc3-zE.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as PageHeader, l as StatCard, r as LoadingPanel, t as EmptyState } from "./ui-kit-8AXO-XKI.mjs";
import { gt as ChartColumn } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analytics-Cg-aUzYe.js
var import_jsx_runtime = require_jsx_runtime();
var STAGES = [
	"screening",
	"shortlisted",
	"interviewing",
	"offer",
	"hired",
	"rejected"
];
function AnalyticsPage() {
	const { data, isLoading } = useQuery({
		queryKey: ["analytics"],
		queryFn: async () => {
			const [apps, events, interviews] = await Promise.all([
				supabase.from("applications").select("id,stage,status,match_score,ai_recommendation,created_at,screened_at,job:jobs(title)"),
				supabase.from("audit_events").select("actor_type,action,created_at").limit(1e3),
				supabase.from("interviews").select("feedback_rating,status")
			]);
			if (apps.error) throw new Error(apps.error.message);
			return {
				apps: apps.data ?? [],
				events: events.data ?? [],
				interviews: interviews.data ?? []
			};
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 6,
		label: "Crunching numbers…"
	});
	const apps = data?.apps ?? [];
	if (!apps.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Insight",
		title: "Analytics"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-6" }),
		title: "Not enough data yet",
		description: "Screen a few candidates and the funnel, agreement rate and score distribution will populate here."
	})] });
	const scored = apps.filter((a) => a.match_score != null);
	const avgScore = scored.length ? Math.round(scored.reduce((s, a) => s + (a.match_score ?? 0), 0) / scored.length) : 0;
	const decided = apps.filter((a) => a.status === "approved" || a.status === "rejected");
	const agreed = decided.filter((a) => a.status === "approved" && a.ai_recommendation === "advance" || a.status === "rejected" && a.ai_recommendation === "reject");
	const agreement = decided.length ? Math.round(agreed.length / decided.length * 100) : 0;
	const agentEvents = (data?.events ?? []).filter((e) => e.actor_type === "agent").length;
	const humanEvents = (data?.events ?? []).length - agentEvents;
	const dist = [
		[
			"0–39",
			0,
			39
		],
		[
			"40–59",
			40,
			59
		],
		[
			"60–74",
			60,
			74
		],
		[
			"75–84",
			75,
			84
		],
		[
			"85–100",
			85,
			100
		]
	].map(([label, lo, hi]) => ({
		label,
		count: scored.filter((a) => (a.match_score ?? 0) >= lo && (a.match_score ?? 0) <= hi).length
	}));
	const maxDist = Math.max(1, ...dist.map((d) => d.count));
	const funnel = STAGES.map((s) => ({
		stage: s,
		count: apps.filter((a) => a.stage === s).length
	}));
	const maxFunnel = Math.max(1, ...funnel.map((f) => f.count));
	const byJob = Object.values(apps.reduce((acc, a) => {
		const title = a.job?.title ?? "Unassigned";
		acc[title] ??= {
			title,
			total: 0,
			advanced: 0
		};
		acc[title].total += 1;
		if ([
			"shortlisted",
			"interviewing",
			"offer",
			"hired"
		].includes(a.stage)) acc[title].advanced += 1;
		return acc;
	}, {}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Insight",
			title: "Pipeline analytics",
			description: "The agreement rate is the honesty metric: how often a human confirmed the agent's recommendation. A very high number means the automation is calibrated; a low one means the rubric needs tuning."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Candidates screened",
					value: scored.length,
					hint: `${apps.length} total applications`,
					tone: "primary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Average match score",
					value: `${avgScore}`,
					hint: "across screened candidates",
					tone: "accent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Human/agent agreement",
					value: `${agreement}%`,
					hint: `${decided.length} decisions reviewed`,
					tone: agreement >= 70 ? "success" : "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Automated vs human steps",
					value: `${agentEvents}/${humanEvents}`,
					hint: "audited events",
					tone: "default"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: "Stage distribution"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 space-y-3",
					children: funnel.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-28 shrink-0 text-xs capitalize text-muted-foreground",
								children: f.stage
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 flex-1 overflow-hidden rounded-full bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full",
									style: {
										width: `${Math.max(2, f.count / maxFunnel * 100)}%`,
										backgroundImage: "var(--gradient-primary)"
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-8 text-right font-mono text-xs",
								children: f.count
							})
						]
					}, f.stage))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: "Match score distribution"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex h-44 items-end gap-3",
					children: dist.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-muted-foreground",
								children: d.count
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full rounded-t-lg transition-all",
								style: {
									height: `${d.count / maxDist * 100}%`,
									minHeight: 4,
									backgroundImage: "var(--gradient-primary)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-muted-foreground",
								children: d.label
							})
						]
					}, d.label))
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel mt-6 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hairline px-5 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-sm font-semibold",
					children: "Conversion by role"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: byJob.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-4 px-5 py-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate",
							children: j.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground",
							children: [
								j.advanced,
								"/",
								j.total,
								" advanced"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "w-14 text-right font-mono text-xs text-primary",
							children: [Math.round(j.advanced / Math.max(1, j.total) * 100), "%"]
						})
					]
				}, j.title))
			})]
		})
	] });
}
//#endregion
export { AnalyticsPage as component };
