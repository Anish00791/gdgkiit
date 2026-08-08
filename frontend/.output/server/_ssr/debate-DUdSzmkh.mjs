import { t as supabase } from "./client-CFjc3-zE.mjs";
import { n as COUNCIL, s as VERDICT_LABEL } from "./debate-BCItYeLq.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as Pill, i as PageHeader, l as StatCard, r as LoadingPanel, t as EmptyState } from "./ui-kit-8AXO-XKI.mjs";
import { Z as Gavel, k as Scale, s as UsersRound } from "../_libs/lucide-react.mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as VerdictBadge, f as getCouncilAnalytics, t as AgentAvatar } from "./debate.functions-BCcuourI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/debate-DUdSzmkh.js
var import_jsx_runtime = require_jsx_runtime();
function DebateIndex() {
	const analyticsFn = useServerFn(getCouncilAnalytics);
	const { data, isLoading } = useQuery({
		queryKey: ["debate-index"],
		queryFn: async () => {
			const [{ data: candidates, error }, { data: debates, error: dErr }] = await Promise.all([supabase.from("candidates").select("id, full_name, headline, years_experience, location, skills").order("created_at", { ascending: false }).limit(200), supabase.from("debates").select("id,candidate_ids,recommendation,consensus,confidence,human_decision,is_simulation,created_at,title").order("created_at", { ascending: false }).limit(80)]);
			if (error) throw new Error(error.message);
			if (dErr) throw new Error(dErr.message);
			const latest = /* @__PURE__ */ new Map();
			for (const d of debates ?? []) {
				if (d.is_simulation) continue;
				for (const id of d.candidate_ids ?? []) if (!latest.has(id)) latest.set(id, d);
			}
			return {
				candidates: (candidates ?? []).map((c) => ({
					...c,
					debate: latest.get(c.id) ?? null
				})),
				debates: debates ?? []
			};
		}
	});
	const { data: analytics } = useQuery({
		queryKey: ["council-analytics"],
		queryFn: () => analyticsFn({})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Agentic decisioning",
			title: "AI Recruiter Debate",
			description: "Ten specialist agents evaluate each candidate independently, cross-examine each other's evidence, then vote. Every argument, disagreement and decision is stored, explainable and auditable."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Council sessions",
					value: analytics?.totals.debates ?? 0,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Human decisions recorded",
					value: analytics?.totals.decided ?? 0,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Average consensus",
					value: `${analytics?.totals.avgConsensus ?? 0}%`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Human overrides",
					value: analytics?.totals.overrides ?? 0,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-4" })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8 rounded-2xl border border-border/70 bg-card/50 p-5 backdrop-blur",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: "The hiring council"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Each agent owns one mandate, carries its own vote weight, and is measured against the decisions your team actually made."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3",
					children: COUNCIL.map((agent) => {
						const stat = analytics?.agents.find((a) => a.agent === agent.key);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border/60 bg-background/40 p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentAvatar, {
											agent: agent.key,
											size: 34
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: agent.short
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-muted-foreground",
												children: ["Vote weight ×", agent.weight]
											})]
										}),
										stat?.agreement !== null && stat?.agreement !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: stat.agreement >= 70 ? "success" : stat.agreement >= 45 ? "warning" : "danger",
											className: "ml-auto",
											children: [stat.agreement, "% aligned"]
										}) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2.5 line-clamp-2 text-xs text-muted-foreground",
									children: agent.mandate
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-[11px] text-muted-foreground",
									children: [
										stat?.debates ?? 0,
										" reviews · avg confidence ",
										stat?.avgConfidence ?? 0,
										"% · ",
										stat?.challenges ?? 0,
										" ",
										"challenges raised"
									]
								})
							]
						}, agent.key);
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: "Convene the council"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Pick a candidate to open their boardroom."
				}),
				isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
					rows: 5,
					label: "Loading talent pool"
				}) : !data?.candidates.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, { className: "size-4" }),
					title: "No candidates yet",
					description: "Upload resumes against a job post and the council can start deliberating."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3",
					children: data.candidates.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/debate/$candidateId",
						params: { candidateId: c.id },
						className: "focus-ring group rounded-2xl border border-border/70 bg-card/50 p-4 backdrop-blur transition-colors hover:border-primary/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-medium",
										children: c.full_name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs text-muted-foreground",
										children: c.headline ?? "No headline parsed"
									})]
								}), c.debate?.recommendation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerdictBadge, { verdict: c.debate.recommendation }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Not deliberated" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-1.5",
								children: (c.skills ?? []).slice(0, 4).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md border border-border/60 px-1.5 py-0.5 text-[10px] text-muted-foreground",
									children: s
								}, s))
							}),
							c.debate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-[11px] text-muted-foreground",
								children: [
									"Consensus ",
									c.debate.consensus,
									"% · confidence ",
									c.debate.confidence,
									"%",
									c.debate.human_decision ? ` · human: ${c.debate.human_decision}` : " · awaiting human decision"
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[11px] text-primary opacity-0 transition-opacity group-hover:opacity-100",
								children: "Convene the council →"
							})
						]
					}, c.id))
				})
			]
		}),
		data?.debates.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-semibold",
				children: "Recent sessions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-card/50",
				children: data.debates.slice(0, 12).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/debate/$candidateId",
					params: { candidateId: d.candidate_ids?.[0] ?? "" },
					search: { debate: d.id },
					className: "focus-ring flex flex-wrap items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate",
							children: d.title
						}),
						d.is_simulation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "accent",
							children: "what-if"
						}) : null,
						d.recommendation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerdictBadge, { verdict: d.recommendation }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground tabular-nums",
							children: [d.consensus, "% consensus"]
						}),
						d.human_decision ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "success",
							children: VERDICT_LABEL[d.human_decision] ?? d.human_decision
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: new Date(d.created_at).toLocaleString()
						})
					]
				}, d.id))
			})]
		}) : null
	] });
}
//#endregion
export { DebateIndex as component };
