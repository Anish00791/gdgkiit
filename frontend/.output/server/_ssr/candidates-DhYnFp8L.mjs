import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState } from "./ui-kit-8AXO-XKI.mjs";
import { a as semanticSearch } from "./agents.functions-DrAD3VOn.mjs";
import { t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { E as Search, o as Users, q as LoaderCircle, y as Sparkles } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/candidates-DhYnFp8L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CandidatesPage() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [results, setResults] = (0, import_react.useState)(null);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const { data: candidates, isLoading } = useQuery({
		queryKey: ["candidates"],
		queryFn: async () => {
			const { data, error } = await supabase.from("candidates").select("*, applications(id, stage, match_score, job:jobs(title))").order("created_at", { ascending: false });
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const runSearch = async (e) => {
		e.preventDefault();
		if (!query.trim()) {
			setResults(null);
			return;
		}
		setSearching(true);
		try {
			const res = await semanticSearch({ data: { query: query.trim() } });
			setResults(res.results);
			if (!res.results.length) toast.info("No semantic matches above the relevance threshold.");
		} catch (error) {
			toast.error(errorMessage(error, "Search failed"));
		} finally {
			setSearching(false);
		}
	};
	const list = candidates ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Talent",
			title: "Candidate pool",
			description: "Every parsed resume becomes a reusable profile with an embedding, so you can search by intent — “fintech backend engineer who has scaled Postgres” — across all roles."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: runSearch,
			className: "panel mb-6 flex flex-wrap items-center gap-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-[240px] flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Describe the person you need…",
						"aria-label": "Semantic candidate search",
						className: "focus-ring w-full rounded-xl border border-input bg-background/60 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary/50"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: searching,
					className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-60",
					style: {
						backgroundImage: "var(--gradient-primary)",
						color: "var(--primary-foreground)"
					},
					children: [searching ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), "Semantic search"]
				}),
				results ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setResults(null);
						setQuery("");
					},
					className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm",
					children: "Clear"
				}) : null
			]
		}),
		results ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mb-3 font-display text-sm font-semibold",
				children: [
					results.length,
					" semantic matches for “",
					query,
					"”"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "truncate font-display text-base font-semibold",
									children: r.full_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: r.headline || "—"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: "accent",
								children: [Math.round(r.similarity * 100), "% match"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-[11px] text-muted-foreground",
							children: [
								"vector ",
								Math.round(r.vector_score * 100),
								"% · keyword ",
								Math.round(r.keyword_score * 100),
								"% ·",
								" ",
								r.years_experience,
								"y · ",
								r.location || "location unknown"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-1",
							children: (r.skills ?? []).slice(0, 8).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-secondary px-1.5 py-0.5 text-[10px]",
								children: s
							}, s))
						})
					]
				}, r.id))
			})]
		}) : null,
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 5,
			label: "Loading candidates…"
		}) : list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-6" }),
			title: "No candidates yet",
			description: "Upload resumes from a job pipeline — parsed profiles land here automatically and stay searchable forever."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "panel overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "hairline text-xs uppercase tracking-wider text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Candidate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Experience"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Top skills"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Applications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Source"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: list.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "transition-colors hover:bg-surface-2/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-5 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/candidates/$candidateId",
									params: { candidateId: c.id },
									className: "focus-ring font-medium hover:text-primary",
									children: c.full_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: c.email || "no email"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-5 py-3 text-xs text-muted-foreground",
								children: [
									c.years_experience,
									"y · ",
									c.location || "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1",
									children: (c.skills ?? []).slice(0, 5).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-secondary px-1.5 py-0.5 text-[10px]",
										children: s
									}, s))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs text-muted-foreground",
								children: (c.applications ?? []).length ? (c.applications ?? []).map((a) => `${a.job?.title ?? "role"} (${a.match_score ?? "–"})`).join(", ") : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: c.ocr_used ? "warning" : "neutral",
									children: c.ocr_used ? "OCR" : "text layer"
								})
							})
						]
					}, c.id))
				})]
			})
		})
	] });
}
//#endregion
export { CandidatesPage as component };
