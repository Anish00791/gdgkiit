import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { d as AGENTS, f as EXAMPLE_PROMPTS, h as RECRUITGPT_VERSION, m as QUICK_ACTIONS, p as FOLLOW_UP_DEFAULTS } from "./router-Bf-IeJqy.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { Ct as BadgeCheck, E as Search, F as Pin, N as Plus, R as Mic, S as ShieldCheck, St as Bookmark, Tt as ArrowRight, V as MessageSquareQuote, Y as History, Z as Gavel, _ as Star, at as Command, dt as CircleCheck, f as TrendingUp, i as Volume2, mt as ChevronDown, p as Trash2, q as LoaderCircle, st as Clock3, tt as FileText, v as Square, wt as ArrowUp, xt as BrainCircuit, y as Sparkles, z as MicOff } from "../_libs/lucide-react.mjs";
import { a as PolarGrid, n as Radar, o as ResponsiveContainer, r as PolarAngleAxis, t as RadarChart } from "../_libs/recharts+[...].mjs";
import { n as DialogContent, t as Dialog } from "./dialog-DGl8EHd4.mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
import { t as _e } from "../_libs/cmdk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/copilot-DzlJGuVu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* RecruitGPT — rich result cards rendered inline inside the conversation.
*/
function Shell({ title, icon, children, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise-in overflow-hidden rounded-2xl border border-border/60 bg-card/70 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center justify-between gap-3 border-b border-border/50 bg-white/[0.02] px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-7 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary",
					children: icon
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "truncate font-display text-sm font-semibold text-foreground",
					children: title
				})]
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-4",
			children
		})]
	});
}
function scoreTone(score) {
	if (score == null) return "text-muted-foreground";
	if (score >= 80) return "text-success";
	if (score >= 60) return "text-primary";
	if (score >= 40) return "text-warning";
	return "text-destructive";
}
function CopilotCardView({ card }) {
	switch (card.type) {
		case "candidates":
		case "ranking": {
			const rows = card.rows;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
				title: card.type === "ranking" ? `${card.title} — ${card.job}` : card.title,
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-2",
					children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "group flex items-start gap-3 rounded-xl border border-border/50 bg-background/40 p-3 transition hover:border-primary/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-xs font-semibold tabular-nums text-muted-foreground",
								children: i + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-1",
										children: [
											r.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/candidates/$candidateId",
												params: { candidateId: r.id },
												className: "truncate font-medium text-foreground hover:text-primary",
												children: r.name
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate font-medium text-foreground",
												children: r.name
											}),
											r.years ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted-foreground",
												children: [r.years, " yrs"]
											}) : null,
											r.location ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted-foreground",
												children: ["· ", r.location]
											}) : null
										]
									}),
									r.headline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs text-muted-foreground",
										children: r.headline
									}) : null,
									r.reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground/90",
										children: r.reason
									}) : null,
									r.matched?.length || r.missing?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex flex-wrap gap-1",
										children: [(r.matched ?? []).slice(0, 6).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-success/12 px-1.5 py-0.5 text-[10px] font-medium text-success",
											children: s
										}, `m${s}`)), (r.missing ?? []).slice(0, 4).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-destructive/12 px-1.5 py-0.5 text-[10px] font-medium text-destructive",
											children: s
										}, `x${s}`))]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "shrink-0 text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("font-display text-lg font-semibold tabular-nums", scoreTone(r.score)),
									children: r.score ?? "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] uppercase tracking-wider text-muted-foreground",
									children: "match"
								})]
							})
						]
					}, r.id || r.name))
				})
			});
		}
		case "comparison": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: card.title,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4" }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[520px] text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border/60 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 text-xs font-medium uppercase tracking-wider text-muted-foreground",
							children: "Metric"
						}), card.candidates.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
							className: "py-2 pr-3 font-display text-sm font-semibold text-foreground",
							children: [c.name, c.name === card.winner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
								className: "ml-1 inline size-4 text-success",
								"aria-label": "Recommended"
							}) : null]
						}, c.name))]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: card.metrics.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border/30 last:border-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 pr-3 text-xs text-muted-foreground",
							children: m
						}), card.candidates.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 pr-3 tabular-nums text-foreground",
							children: c.values[m] ?? "—"
						}, c.name + m))]
					}, m)) })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-xl border border-success/30 bg-success/8 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold uppercase tracking-wider text-success",
					children: ["Recommendation · ", card.winner]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-foreground/90",
					children: card.reason
				})]
			})]
		});
		case "twin": {
			const data = card.dna.map((d) => ({
				subject: d.label,
				value: d.value
			}));
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
				title: card.title,
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "size-4" }),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] uppercase tracking-wider text-muted-foreground",
					children: "Digital Twin Agent"
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-[minmax(0,220px)_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[200px]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
								data,
								outerRadius: "72%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "hsl(var(--border))" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
										dataKey: "subject",
										tick: {
											fontSize: 9,
											fill: "hsl(var(--muted-foreground))"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
										dataKey: "value",
										stroke: "var(--twin-blue, #3B82F6)",
										fill: "var(--twin-blue, #3B82F6)",
										fillOpacity: .28
									})
								]
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: card.predictions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: p.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("text-sm font-semibold tabular-nums", p.invert ? scoreTone(100 - p.value) : scoreTone(p.value)),
									children: [p.value, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 h-1.5 overflow-hidden rounded-full bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("h-full rounded-full", p.invert ? "bg-destructive/70" : "bg-primary"),
									style: { width: `${Math.min(100, p.value)}%` }
								})
							}),
							p.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: p.hint
							}) : null
						] }, p.label))
					})]
				})
			});
		}
		case "debate": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: card.title,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareQuote, { className: "size-4" }),
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[11px] text-muted-foreground",
				children: [Math.round(card.confidence * 100), "% confidence"]
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 sm:grid-cols-2",
				children: card.positions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border/50 bg-background/40 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-wider text-primary",
								children: p.agent
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tabular-nums text-muted-foreground",
								children: p.score
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm font-medium text-foreground",
							children: ["Backs: ", p.stance]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-relaxed text-muted-foreground",
							children: p.argument
						})
					]
				}, p.agent))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-xl border border-primary/30 bg-primary/8 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-wider text-primary",
					children: "Final verdict"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-foreground/90",
					children: card.verdict
				})]
			})]
		});
		case "simulation": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: `${card.title} — ${card.candidate}`,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-xs text-muted-foreground",
				children: ["Scenario: ", card.scenario]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: card.deltas.map((d) => {
					const delta = d.after - d.before;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: d.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-foreground",
							children: [
								d.before,
								"% → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: delta >= 0 ? "text-success" : "text-destructive",
									children: [d.after, "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("ml-1", delta >= 0 ? "text-success" : "text-destructive"),
									children: [
										"(",
										delta >= 0 ? "+" : "",
										delta,
										")"
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1 h-1.5 overflow-hidden rounded-full bg-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-y-0 left-0 rounded-full bg-muted-foreground/40",
							style: { width: `${d.before}%` }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-y-0 left-0 rounded-full bg-primary/80",
							style: { width: `${d.after}%` }
						})]
					})] }, d.label);
				})
			})]
		});
		case "report": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
			title: card.title,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }),
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => window.print(),
				className: "rounded-lg border border-border/60 px-2 py-1 text-[11px] font-medium text-muted-foreground transition hover:border-primary/50 hover:text-primary",
				children: "Export PDF"
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: card.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border/50 bg-background/40 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold text-foreground",
							children: s.heading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-relaxed text-muted-foreground",
							children: s.body
						}),
						s.bullets?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1",
							children: s.bullets.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2 text-xs text-foreground/85",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-3 shrink-0 text-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: b })]
							}, i))
						}) : null
					]
				}, s.heading))
			})
		});
		case "metrics": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
			title: card.title,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4" }),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
				children: card.stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border/50 bg-background/40 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-wider text-muted-foreground",
							children: s.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-xl font-semibold tabular-nums text-foreground",
							children: s.value
						}),
						s.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-muted-foreground",
							children: s.hint
						}) : null
					]
				}, s.label))
			})
		});
		case "questions": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
			title: card.title,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareQuote, { className: "size-4" }),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-2",
				children: card.items.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl border border-border/50 bg-background/40 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-medium text-foreground",
						children: [
							i + 1,
							". ",
							q.question
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground",
						children: [
							q.competency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Competency: ", q.competency] }) : null,
							q.why ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Why: ", q.why] }) : null,
							q.signal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Strong answer: ", q.signal] }) : null
						]
					})]
				}, i))
			})
		});
		case "action": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: card.title,
			icon: card.status === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-4" }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-foreground/90",
					children: card.detail
				}), card.link ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: card.link,
					className: "inline-flex items-center gap-1 rounded-lg border border-primary/40 px-2.5 py-1 text-xs font-medium text-primary transition hover:bg-primary/10",
					children: ["Open ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3" })]
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-[11px] uppercase tracking-wider text-muted-foreground",
				children: card.status === "done" ? "Executed and written to the audit trail" : "Draft — human approval required"
			})]
		});
		default: return null;
	}
}
var Command$2 = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command$2.displayName = _e.displayName;
var CommandDialog = ({ children, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "overflow-hidden p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command$2, {
				className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5",
				children
			})
		})
	});
};
var CommandInput = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Input, {
		ref,
		className: cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react.forwardRef((props, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Item, {
	ref,
	className: cn("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
function RecruitGptPage() {
	const qc = useQueryClient();
	const [threadId, setThreadId] = (0, import_react.useState)(null);
	const [input, setInput] = (0, import_react.useState)("");
	const [turns, setTurns] = (0, import_react.useState)([]);
	const [status, setStatus] = (0, import_react.useState)(null);
	const [activeTools, setActiveTools] = (0, import_react.useState)([]);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [paletteOpen, setPaletteOpen] = (0, import_react.useState)(false);
	const [listening, setListening] = (0, import_react.useState)(false);
	const [speak, setSpeak] = (0, import_react.useState)(false);
	const abortRef = (0, import_react.useRef)(null);
	const endRef = (0, import_react.useRef)(null);
	const inputRef = (0, import_react.useRef)(null);
	const recognitionRef = (0, import_react.useRef)(null);
	const threads = useQuery({
		queryKey: ["copilot-threads"],
		queryFn: async () => {
			const { data, error } = await supabase.from("copilot_threads").select("id, title, pinned, last_message_at").order("pinned", { ascending: false }).order("last_message_at", { ascending: false }).limit(60);
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const saved = useQuery({
		queryKey: ["copilot-saved"],
		queryFn: async () => {
			const { data, error } = await supabase.from("copilot_saved_queries").select("id, label, query, kind, created_at").order("created_at", { ascending: false }).limit(40);
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const favorites = useQuery({
		queryKey: ["copilot-favorites"],
		queryFn: async () => {
			const { data, error } = await supabase.from("copilot_favorites").select("id, note, candidates(id, full_name, headline)").limit(20);
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const reports = useQuery({
		queryKey: ["copilot-reports"],
		queryFn: async () => {
			const { data, error } = await supabase.from("copilot_reports").select("id, title, created_at, status").order("created_at", { ascending: false }).limit(15);
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const openThread = (0, import_react.useCallback)(async (id) => {
		setThreadId(id);
		const { data, error } = await supabase.from("copilot_turns").select("*").eq("thread_id", id).order("created_at", { ascending: true });
		if (error) {
			toast.error(error.message);
			return;
		}
		setTurns((data ?? []).map((t) => ({
			id: t.id,
			role: t.role,
			content: t.content,
			reasoning: t.reasoning ?? {},
			evidence: t.evidence ?? [],
			decisionPath: t.decision_path ?? [],
			cards: t.supporting_data?.cards ?? [],
			followUps: t.follow_ups ?? [],
			traces: t.agents ?? [],
			confidence: t.confidence ?? void 0,
			model: t.model ?? void 0,
			modelVersion: t.model_version,
			latencyMs: t.latency_ms ?? void 0,
			createdAt: t.created_at
		})));
	}, []);
	const newThread = (0, import_react.useCallback)(() => {
		setThreadId(null);
		setTurns([]);
		setActiveTools([]);
		setStatus(null);
		inputRef.current?.focus();
	}, []);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [
		turns,
		activeTools,
		status
	]);
	(0, import_react.useEffect)(() => {
		inputRef.current?.focus();
	}, [threadId, running]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setPaletteOpen((o) => !o);
			}
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
				e.preventDefault();
				newThread();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [newThread]);
	const toggleMic = () => {
		const SR = window.SpeechRecognition ?? window.webkitSpeechRecognition;
		if (!SR) {
			toast.error("Voice input is not supported in this browser.");
			return;
		}
		if (listening) {
			recognitionRef.current?.stop();
			setListening(false);
			return;
		}
		const rec = new SR();
		rec.lang = "en-US";
		rec.interimResults = true;
		rec.continuous = false;
		rec.onresult = (e) => {
			const text = Array.from(e.results).map((r) => r[0].transcript).join(" ");
			setInput(text);
		};
		rec.onend = () => setListening(false);
		rec.onerror = () => setListening(false);
		recognitionRef.current = rec;
		rec.start();
		setListening(true);
	};
	const speakAnswer = (0, import_react.useCallback)((text) => {
		if (!speak || typeof window === "undefined" || !window.speechSynthesis) return;
		const clean = text.replace(/[#*`>_-]/g, " ").slice(0, 900);
		const utter = new SpeechSynthesisUtterance(clean);
		utter.rate = 1.03;
		window.speechSynthesis.cancel();
		window.speechSynthesis.speak(utter);
	}, [speak]);
	const ask = (0, import_react.useCallback)(async (question) => {
		const q = question.trim();
		if (!q || running) return;
		setInput("");
		setRunning(true);
		setStatus("Connecting");
		setActiveTools([]);
		const localId = `local-${Date.now()}`;
		setTurns((t) => [
			...t,
			{
				id: `${localId}-u`,
				role: "user",
				content: q
			},
			{
				id: localId,
				role: "assistant",
				content: "",
				cards: [],
				streaming: true
			}
		]);
		const controller = new AbortController();
		abortRef.current = controller;
		try {
			const { data: sessionData } = await supabase.auth.getSession();
			const token = sessionData.session?.access_token;
			if (!token) throw new Error("Your session expired. Please sign in again.");
			const res = await fetch("/api/copilot", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					threadId,
					question: q
				}),
				signal: controller.signal
			});
			if (!res.ok || !res.body) throw new Error(await res.text().catch(() => "The copilot is unavailable."));
			const reader = res.body.getReader();
			const decoder = new TextDecoder();
			let buffer = "";
			let finished = false;
			while (!finished) {
				const { done, value } = await reader.read();
				if (done) break;
				buffer += decoder.decode(value, { stream: true });
				const frames = buffer.split("\n\n");
				buffer = frames.pop() ?? "";
				for (const frame of frames) {
					const line = frame.trim();
					if (!line.startsWith("data:")) continue;
					let event;
					try {
						event = JSON.parse(line.slice(5).trim());
					} catch {
						continue;
					}
					if (event.type === "thread") setThreadId(event.threadId);
					else if (event.type === "status") setStatus(event.label);
					else if (event.type === "tool") {
						if (event.phase === "start") {
							setStatus(event.trace.label);
							setActiveTools((t) => [...t, {
								...event.trace,
								ok: true,
								ms: 0,
								input: {},
								summary: ""
							}]);
						} else setActiveTools((t) => t.map((x) => x.tool === event.trace.tool && !x.summary ? event.trace : x));
					} else if (event.type === "card") setTurns((t) => t.map((x) => x.id === localId ? {
						...x,
						cards: [...x.cards ?? [], event.card]
					} : x));
					else if (event.type === "delta") {
						setStatus(null);
						setTurns((t) => t.map((x) => x.id === localId ? {
							...x,
							content: x.content + event.text
						} : x));
					} else if (event.type === "final") {
						const a = event.answer;
						finished = true;
						setTurns((t) => t.map((x) => x.id === localId ? {
							...x,
							id: event.turnId || localId,
							content: a.content,
							reasoning: a.reasoning,
							evidence: a.evidence,
							decisionPath: a.decisionPath,
							cards: a.cards,
							followUps: a.followUps,
							traces: a.traces,
							confidence: a.confidence,
							model: a.model,
							modelVersion: a.modelVersion,
							latencyMs: a.latencyMs,
							streaming: false
						} : x));
						speakAnswer(a.content);
					} else if (event.type === "error") throw new Error(event.message);
				}
			}
		} catch (e) {
			if (e?.name === "AbortError") setTurns((t) => t.map((x) => x.streaming ? {
				...x,
				streaming: false,
				content: x.content || "_Stopped._"
			} : x));
			else {
				const msg = errorMessage(e, "The copilot could not answer that");
				toast.error(msg);
				setTurns((t) => t.map((x) => x.streaming ? {
					...x,
					streaming: false,
					content: x.content || `⚠️ ${msg}`
				} : x));
			}
		} finally {
			setRunning(false);
			setStatus(null);
			setActiveTools([]);
			abortRef.current = null;
			qc.invalidateQueries({ queryKey: ["copilot-threads"] });
			qc.invalidateQueries({ queryKey: ["copilot-saved"] });
			qc.invalidateQueries({ queryKey: ["copilot-reports"] });
		}
	}, [
		qc,
		running,
		speakAnswer,
		threadId
	]);
	const pinThread = useMutation({
		mutationFn: async ({ id, pinned }) => {
			const { error } = await supabase.from("copilot_threads").update({ pinned }).eq("id", id);
			if (error) throw new Error(error.message);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["copilot-threads"] })
	});
	const deleteThread = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("copilot_threads").delete().eq("id", id);
			if (error) throw new Error(error.message);
		},
		onSuccess: (_d, id) => {
			if (id === threadId) newThread();
			qc.invalidateQueries({ queryKey: ["copilot-threads"] });
		}
	});
	const saveQuery = async () => {
		const last = [...turns].reverse().find((t) => t.role === "user");
		if (!last) return;
		const userId = (await supabase.auth.getUser()).data.user?.id;
		if (!userId) return;
		const { error } = await supabase.from("copilot_saved_queries").insert({
			user_id: userId,
			label: last.content.slice(0, 60),
			query: last.content,
			kind: "saved"
		});
		if (error) toast.error(error.message);
		else {
			toast.success("Query saved");
			qc.invalidateQueries({ queryKey: ["copilot-saved"] });
		}
	};
	const pinned = (threads.data ?? []).filter((t) => t.pinned);
	const recentThreads = (threads.data ?? []).filter((t) => !t.pinned);
	const recentSearches = (saved.data ?? []).filter((s) => s.kind === "recent").slice(0, 8);
	const savedQueries = (saved.data ?? []).filter((s) => s.kind === "saved").slice(0, 8);
	const hasConversation = turns.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "-m-4 flex h-[calc(100vh-4rem)] gap-0 sm:-m-6 lg:-m-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden w-[260px] shrink-0 flex-col border-r border-border/60 bg-card/40 backdrop-blur-xl lg:flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: newThread,
						className: "flex w-full items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-twin-violet px-3 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition hover:brightness-110",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New conversation"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPaletteOpen(true),
						className: "mt-2 flex w-full items-center justify-between rounded-xl border border-border/60 px-3 py-2 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-3.5" }), " Quick actions"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
							className: "rounded border border-border/60 px-1 py-0.5 text-[10px]",
							children: "⌘K"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-0 flex-1 space-y-5 overflow-y-auto px-3 pb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelGroup, {
							title: "Pinned",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "size-3" }),
							count: pinned.length,
							children: pinned.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreadRow, {
								thread: t,
								active: t.id === threadId,
								onOpen: () => openThread(t.id),
								onPin: () => pinThread.mutate({
									id: t.id,
									pinned: !t.pinned
								}),
								onDelete: () => deleteThread.mutate(t.id)
							}, t.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelGroup, {
							title: "Conversations",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-3" }),
							count: recentThreads.length,
							children: recentThreads.slice(0, 20).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreadRow, {
								thread: t,
								active: t.id === threadId,
								onOpen: () => openThread(t.id),
								onPin: () => pinThread.mutate({
									id: t.id,
									pinned: !t.pinned
								}),
								onDelete: () => deleteThread.mutate(t.id)
							}, t.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelGroup, {
							title: "Saved queries",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "size-3" }),
							count: savedQueries.length,
							children: savedQueries.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => ask(s.query),
								className: "block w-full truncate rounded-lg px-2 py-1.5 text-left text-xs text-muted-foreground transition hover:bg-muted/50 hover:text-foreground",
								children: s.label
							}, s.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelGroup, {
							title: "Recent searches",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-3" }),
							count: recentSearches.length,
							children: recentSearches.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => ask(s.query),
								className: "block w-full truncate rounded-lg px-2 py-1.5 text-left text-xs text-muted-foreground transition hover:bg-muted/50 hover:text-foreground",
								children: s.label
							}, s.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelGroup, {
							title: "Favourite candidates",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3" }),
							count: (favorites.data ?? []).length,
							children: (favorites.data ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/candidates/$candidateId",
								params: { candidateId: f.candidates?.id },
								className: "block truncate rounded-lg px-2 py-1.5 text-xs text-muted-foreground transition hover:bg-muted/50 hover:text-foreground",
								children: f.candidates?.full_name
							}, f.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelGroup, {
							title: "Draft reports",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-3" }),
							count: (reports.data ?? []).length,
							children: (reports.data ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => ask(`Summarise the report “${r.title}” and its final recommendation.`),
								className: "block w-full truncate rounded-lg px-2 py-1.5 text-left text-xs text-muted-foreground transition hover:bg-muted/50 hover:text-foreground",
								children: r.title
							}, r.id))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3 sm:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary via-twin-violet to-twin-cyan text-primary-foreground shadow-lg shadow-primary/25",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "truncate font-display text-base font-semibold text-foreground",
									children: "RecruitGPT"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-[11px] text-muted-foreground",
									children: ["AI Hiring Copilot · 8 specialist agents · ", RECRUITGPT_VERSION]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSpeak((s) => !s),
									className: cn("rounded-lg border px-2.5 py-1.5 text-xs font-medium transition", speak ? "border-primary/50 bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"),
									title: "Speak answers aloud",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-3.5" })
								}),
								hasConversation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: saveQuery,
									className: "rounded-lg border border-border/60 px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "size-3.5" })
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPaletteOpen(true),
									className: "hidden items-center gap-1.5 rounded-lg border border-border/60 px-2.5 py-1.5 text-xs text-muted-foreground transition hover:text-foreground sm:flex",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command, { className: "size-3.5" }), " K"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto w-full max-w-3xl",
							children: [
								!hasConversation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { onPick: ask }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-6",
									children: turns.map((turn) => turn.role === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex justify-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "max-w-[85%] rounded-2xl bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground shadow-lg shadow-primary/20",
											children: turn.content
										})
									}, turn.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssistantTurn, {
										turn,
										onFollowUp: ask
									}, turn.id))
								}),
								running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentActivity, {
									status,
									tools: activeTools
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-border/60 bg-background/80 px-4 py-4 backdrop-blur-xl sm:px-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto w-full max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: (e) => {
									e.preventDefault();
									ask(input);
								},
								className: "relative rounded-2xl border border-border/70 bg-card/70 p-2 shadow-[0_20px_60px_-40px_rgba(0,0,0,1)] transition focus-within:border-primary/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									ref: inputRef,
									value: input,
									onChange: (e) => setInput(e.target.value),
									onKeyDown: (e) => {
										if (e.key === "Enter" && !e.shiftKey) {
											e.preventDefault();
											ask(input);
										}
									},
									rows: 1,
									placeholder: "What would you like to do today?",
									className: "max-h-40 min-h-[44px] w-full resize-none bg-transparent px-3 py-2.5 pr-24 text-sm text-foreground outline-none placeholder:text-muted-foreground"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-2.5 right-2.5 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: toggleMic,
										className: cn("grid size-9 place-items-center rounded-xl border transition", listening ? "border-destructive/50 bg-destructive/15 text-destructive" : "border-border/60 text-muted-foreground hover:text-foreground"),
										title: "Voice input",
										children: listening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" })
									}), running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => abortRef.current?.abort(),
										className: "grid size-9 place-items-center rounded-xl bg-muted text-foreground transition hover:bg-muted/70",
										title: "Stop",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-3.5" })
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: !input.trim(),
										className: "grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-twin-violet text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110 disabled:opacity-40",
										title: "Send",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-4" })
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-center text-[11px] text-muted-foreground",
								children: "RecruitGPT queries your live workspace. Emails and hiring decisions always require human approval · every answer is written to the audit trail."
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandDialog, {
				open: paletteOpen,
				onOpenChange: setPaletteOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$2, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: "Run a command or ask RecruitGPT…" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No matching command." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
						heading: "Quick actions",
						children: QUICK_ACTIONS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
							onSelect: () => {
								setPaletteOpen(false);
								setInput(a.prompt);
								inputRef.current?.focus();
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-2 size-3.5" }),
								" ",
								a.label
							]
						}, a.label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
						heading: "Prompts",
						children: EXAMPLE_PROMPTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
							onSelect: () => {
								setPaletteOpen(false);
								ask(p.text);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mr-2 size-3.5" }),
								" ",
								p.text
							]
						}, p.text))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
						heading: "Navigate",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
							onSelect: () => {
								setPaletteOpen(false);
								newThread();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 size-3.5" }), " New conversation"]
						})
					})
				] })] })
			})
		]
	});
}
function PanelGroup({ title, icon, count, children }) {
	if (!count) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mb-1 flex items-center gap-1.5 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground",
		children: [
			icon,
			" ",
			title
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-0.5",
		children
	})] });
}
function ThreadRow({ thread, active, onOpen, onPin, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("group flex items-center gap-1 rounded-lg px-2 py-1.5 transition", active ? "bg-primary/12 text-foreground" : "hover:bg-muted/50"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onOpen,
				className: "min-w-0 flex-1 truncate text-left text-xs text-muted-foreground group-hover:text-foreground",
				children: thread.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onPin,
				className: "opacity-0 transition group-hover:opacity-100",
				title: "Pin",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: cn("size-3", thread.pinned ? "text-primary" : "text-muted-foreground") })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onDelete,
				className: "opacity-0 transition group-hover:opacity-100",
				title: "Delete",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3 text-muted-foreground hover:text-destructive" })
			})
		]
	});
}
function Hero({ onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3 text-success" }), " Grounded in your live workspace"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 bg-gradient-to-r from-foreground via-primary to-twin-cyan bg-clip-text font-display text-3xl font-semibold text-transparent sm:text-4xl",
				children: "What would you like to do today?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground",
				children: "Search resumes, rank a pipeline, explain a decision, compare candidates, run the hiring debate, schedule interviews or generate a leadership report — all from one conversation."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-2 text-left sm:grid-cols-2",
				children: EXAMPLE_PROMPTS.slice(0, 8).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPick(p.text),
					className: "group rounded-xl border border-border/60 bg-card/50 p-3 text-left transition hover:border-primary/50 hover:bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-semibold uppercase tracking-[0.16em] text-primary",
						children: p.group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-foreground/90 group-hover:text-foreground",
						children: p.text
					})]
				}, p.text))
			})
		]
	});
}
function AgentActivity({ status, tools }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-foreground",
				children: status ?? "Thinking"
			})]
		}), tools.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-1.5",
			children: tools.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-1.5 rounded-full", t.summary ? "bg-success" : "animate-pulse bg-primary") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("font-medium", AGENTS[t.agent]?.color ?? "text-primary"),
						children: AGENTS[t.agent]?.label ?? "Agent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: t.summary || `${t.label}…`
					}),
					t.ms ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto tabular-nums text-muted-foreground/70",
						children: [t.ms, "ms"]
					}) : null
				]
			}, `${t.tool}-${i}`))
		}) : null]
	});
}
function AssistantTurn({ turn, onFollowUp }) {
	const [openReasoning, setOpenReasoning] = (0, import_react.useState)(false);
	const followUps = (0, import_react.useMemo)(() => turn.followUps?.length ? turn.followUps : turn.streaming ? [] : FOLLOW_UP_DEFAULTS.slice(0, 4), [turn.followUps, turn.streaming]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary via-twin-violet to-twin-cyan text-primary-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "prose prose-sm prose-invert max-w-none text-sm leading-relaxed text-foreground/90 prose-headings:font-display prose-headings:text-foreground prose-strong:text-foreground prose-a:text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
							remarkPlugins: [remarkGfm],
							children: turn.content || "…"
						})
					}), turn.streaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-primary align-middle" }) : null]
				})]
			}),
			turn.cards?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ml-10 space-y-3",
				children: turn.cards.map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopilotCardView, { card }, i))
			}) : null,
			!turn.streaming && (turn.evidence?.length || turn.reasoning?.summary) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ml-10 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOpenReasoning((o) => !o),
					className: "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex flex-wrap items-center gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold uppercase tracking-[0.16em] text-primary",
								children: "AI reasoning"
							}),
							turn.confidence != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-md bg-success/12 px-1.5 py-0.5 font-medium text-success",
								children: [Math.round(turn.confidence * 100), "% confidence"]
							}) : null,
							(turn.evidence ?? []).slice(0, 4).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground",
								children: e
							}, e))
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("size-4 shrink-0 text-muted-foreground transition", openReasoning && "rotate-180") })]
				}), openReasoning ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 border-t border-border/50 px-4 py-3 text-xs",
					children: [
						turn.reasoning?.summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed text-foreground/85",
							children: turn.reasoning.summary
						}) : null,
						turn.reasoning?.steps?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Reasoning"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "list-decimal space-y-0.5 pl-4 text-muted-foreground",
							children: turn.reasoning.steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s }, i))
						})] }) : null,
						turn.decisionPath?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Decision path"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-0.5 text-muted-foreground",
							children: turn.decisionPath.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["→ ", s] }, i))
						})] }) : null,
						turn.traces?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Agents used"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-0.5",
							children: turn.traces.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("font-medium", AGENTS[t.agent]?.color ?? "text-primary"),
									children: AGENTS[t.agent]?.label ?? t.agent
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: t.summary
								})]
							}, i))
						})] }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] text-muted-foreground/70",
							children: [
								"Model ",
								turn.model ?? "—",
								" · ",
								turn.modelVersion ?? "recruitgpt-1.0",
								turn.latencyMs ? ` · ${(turn.latencyMs / 1e3).toFixed(1)}s` : "",
								" ·",
								" ",
								turn.createdAt ? new Date(turn.createdAt).toLocaleString() : (/* @__PURE__ */ new Date()).toLocaleString()
							]
						})
					]
				}) : null]
			}) : null,
			!turn.streaming && followUps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ml-10 flex flex-wrap gap-2",
				children: followUps.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onFollowUp(f),
					className: "rounded-full border border-border/60 bg-card/50 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-primary/50 hover:text-foreground",
					children: f
				}, f))
			}) : null
		]
	});
}
//#endregion
export { RecruitGptPage as component };
