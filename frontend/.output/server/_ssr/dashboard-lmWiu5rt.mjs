import { t as supabase } from "./client-CFjc3-zE.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as Pill, c as ScoreRing, i as PageHeader, l as StatCard, o as STAGE_TONE, r as LoadingPanel, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { n as useAuth } from "./use-auth-jlAZb80l.mjs";
import { Dt as Activity, Tt as ArrowRight, Z as Gavel, bt as Briefcase, d as TriangleAlert, dt as CircleCheck, o as Users, y as Sparkles, yt as CalendarClock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-lmWiu5rt.js
var import_jsx_runtime = require_jsx_runtime();
var STAGES = [
	"screening",
	"shortlisted",
	"interviewing",
	"offer",
	"hired"
];
function Dashboard() {
	const { profile } = useAuth();
	const { data, isLoading, error } = useQuery({
		queryKey: ["dashboard"],
		queryFn: async () => {
			const [jobs, apps, interviews, offers, audit] = await Promise.all([
				supabase.from("jobs").select("id,title,status,department,created_at").order("created_at", { ascending: false }),
				supabase.from("applications").select("id,stage,status,match_score,ai_recommendation,created_at,job:jobs(id,title),candidate:candidates(full_name,headline)").order("match_score", {
					ascending: false,
					nullsFirst: false
				}),
				supabase.from("interviews").select("id,round_name,round_number,scheduled_at,status,application:applications(candidate:candidates(full_name),job:jobs(title))").gte("scheduled_at", (/* @__PURE__ */ new Date(Date.now() - 36e5)).toISOString()).order("scheduled_at", { ascending: true }).limit(5),
				supabase.from("offers").select("id,status,current_level,total_levels"),
				supabase.from("audit_events").select("id,action,summary,actor_type,created_at").order("created_at", { ascending: false }).limit(8)
			]);
			const err = jobs.error || apps.error || interviews.error || offers.error || audit.error;
			if (err) throw new Error(err.message);
			return {
				jobs: jobs.data ?? [],
				apps: apps.data ?? [],
				interviews: interviews.data ?? [],
				offers: offers.data ?? [],
				audit: audit.data ?? []
			};
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Workspace",
			title: "Overview",
			description: "Loading your pipeline…"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "panel shimmer h-32" }, i))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, { rows: 5 })
		})
	] });
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title: "Overview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-6" }),
		title: "We couldn't load your workspace",
		description: error instanceof Error ? error.message : "Unexpected error."
	})] });
	const apps = data?.apps ?? [];
	const openJobs = (data?.jobs ?? []).filter((j) => j.status === "open");
	const pending = apps.filter((a) => a.status === "pending_review");
	const hired = apps.filter((a) => a.stage === "hired");
	const isEmpty = (data?.jobs.length ?? 0) === 0;
	const funnel = STAGES.map((stage) => ({
		stage,
		count: apps.filter((a) => a.stage === stage).length
	}));
	const maxFunnel = Math.max(1, ...funnel.map((f) => f.count));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Workspace",
		title: `Welcome back${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}`,
		description: "Every agent action below is provisional until a human approves it. Approvals waiting on you are highlighted first.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/jobs",
			className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5",
			style: {
				backgroundImage: "var(--gradient-primary)",
				color: "var(--primary-foreground)"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "size-4" }), "Manage job posts"]
		})
	}), isEmpty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-6" }),
		title: "Your workspace is ready",
		description: "Create your first job post, then upload resumes to watch the screening agent rank candidates with an explainable breakdown.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/jobs",
			className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold",
			style: {
				backgroundImage: "var(--gradient-primary)",
				color: "var(--primary-foreground)"
			},
			children: ["Create a job post", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
		})
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Open roles",
					value: openJobs.length,
					hint: `${data?.jobs.length ?? 0} total`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "size-4" }),
					tone: "primary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Candidates in play",
					value: apps.length,
					hint: `${hired.length} hired`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }),
					tone: "accent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Awaiting your approval",
					value: pending.length,
					hint: "Human gate",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }),
					tone: pending.length ? "warning" : "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Offers in approval",
					value: (data?.offers ?? []).filter((o) => o.status === "pending").length,
					hint: `${(data?.offers ?? []).length} total`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "size-4" }),
					tone: "default"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-6 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Hiring funnel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/analytics",
						className: "focus-ring rounded text-xs text-primary hover:underline",
						children: "Full analytics →"
					})]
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
									className: "h-full rounded-full transition-all duration-700",
									style: {
										width: `${Math.max(2, f.count / maxFunnel * 100)}%`,
										backgroundImage: "var(--gradient-primary)"
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-8 text-right font-mono text-xs tabular-nums",
								children: f.count
							})
						]
					}, f.stage))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Upcoming interviews"
					}),
					(data?.interviews ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "Nothing scheduled yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3",
						children: data?.interviews.map((iv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-lg border border-border bg-surface-2/60 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: iv.application?.candidate?.full_name ?? "Candidate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-xs text-muted-foreground",
									children: [
										iv.round_name,
										" · ",
										iv.application?.job?.title ?? ""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 flex items-center gap-1.5 text-xs text-accent",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-3" }), iv.scheduled_at ? new Date(iv.scheduled_at).toLocaleString() : "Unscheduled"]
								})
							]
						}, iv.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/interviews",
						className: "focus-ring mt-4 inline-block rounded text-xs text-primary hover:underline",
						children: "Open scheduler →"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-6 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Top ranked candidates"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: "warning",
						children: [pending.length, " awaiting decision"]
					})]
				}), apps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: "Upload resumes against a job to populate this list."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 divide-y divide-border",
					children: apps.slice(0, 6).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
								score: a.match_score,
								size: 48
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: a.candidate?.full_name ?? "Candidate"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: [
										a.candidate?.headline || "—",
										" · ",
										a.job?.title
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: STAGE_TONE[a.stage] ?? "neutral",
								children: humanise(a.stage)
							}),
							a.job?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/jobs/$jobId",
								params: { jobId: a.job.id },
								className: "focus-ring rounded p-1.5 text-muted-foreground hover:text-primary",
								"aria-label": "Open pipeline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })
							}) : null
						]
					}, a.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-base font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "size-4 text-accent" }), "Recent activity"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-3",
						children: [(data?.audit ?? []).map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-l-2 border-border pl-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-foreground",
								children: ev.summary
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: [
									ev.actor_type === "agent" ? "Agent" : "Human",
									" · ",
									new Date(ev.created_at).toLocaleString()
								]
							})]
						}, ev.id)), (data?.audit ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-muted-foreground",
							children: "No activity recorded yet."
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/audit",
						className: "focus-ring mt-4 inline-block rounded text-xs text-primary hover:underline",
						children: "Full audit trail →"
					})
				]
			})]
		})
	] })] });
}
//#endregion
export { Dashboard as component };
