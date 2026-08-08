import { o as __toESM } from "../_runtime.mjs";
import { c as VERDICT_TONE, s as VERDICT_LABEL, t as AGENT_BY_KEY, u as tally } from "./debate-BCItYeLq.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as Pill } from "./ui-kit-8AXO-XKI.mjs";
import { n as createServerFn } from "./server-C8CkcTPM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DEQn9RB-.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BJD7MP_a.mjs";
import { C as ShieldAlert, M as Quote, Tt as ArrowRight, d as TriangleAlert, ht as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/debate.functions-BCcuourI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* AI Recruiter Debate — boardroom visual language.
* Every component here renders only data produced by the council run.
*/
function VerdictBadge({ verdict, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: VERDICT_TONE[verdict],
		className: cn("uppercase tracking-wide", className),
		children: VERDICT_LABEL[verdict]
	});
}
function AgentAvatar({ agent, size = 36, active }) {
	const meta = AGENT_BY_KEY[agent];
	const initials = meta.short.split(/[\s-]/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("relative inline-flex shrink-0 items-center justify-center rounded-xl border font-semibold", active && "animate-pulse"),
		style: {
			width: size,
			height: size,
			fontSize: size * .34,
			color: meta.color,
			borderColor: `${meta.color}55`,
			background: `linear-gradient(140deg, ${meta.color}22, transparent 70%)`,
			boxShadow: active ? `0 0 0 3px ${meta.color}22` : void 0
		},
		"aria-hidden": true,
		children: initials
	});
}
function ConsensusGauge({ value, label = "Council consensus", size = 168, sub }) {
	const r = size / 2 - 14;
	const c = 2 * Math.PI * r;
	const pct = Math.max(0, Math.min(100, value));
	const tone = pct >= 75 ? "var(--success)" : pct >= 45 ? "var(--warning)" : "var(--destructive)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: size,
			height: size,
			viewBox: `0 0 ${size} ${size}`,
			role: "img",
			"aria-label": `${label} ${pct}%`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: size / 2,
					cy: size / 2,
					r,
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 10,
					className: "text-border/60"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: size / 2,
					cy: size / 2,
					r,
					fill: "none",
					stroke: tone,
					strokeWidth: 10,
					strokeLinecap: "round",
					strokeDasharray: `${pct / 100 * c} ${c}`,
					transform: `rotate(-90 ${size / 2} ${size / 2})`,
					style: { transition: "stroke-dasharray 900ms cubic-bezier(.22,1,.36,1)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
					x: "50%",
					y: "47%",
					textAnchor: "middle",
					className: "fill-foreground font-display",
					fontSize: size * .24,
					fontWeight: 600,
					children: [pct, "%"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "50%",
					y: "63%",
					textAnchor: "middle",
					className: "fill-muted-foreground",
					fontSize: size * .075,
					children: label
				})
			]
		}), sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: sub
		}) : null]
	});
}
function VoteDistribution({ votes }) {
	const rows = tally(votes);
	const total = votes.length || 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2.5",
		children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: VERDICT_LABEL[row.verdict]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground tabular-nums",
						children: [
							row.count,
							" ",
							row.count === 1 ? "vote" : "votes",
							" · weight ",
							row.weight
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 overflow-hidden rounded-full bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("h-full rounded-full transition-[width] duration-700", row.verdict === "strong_hire" && "bg-success", row.verdict === "hire" && "bg-info", row.verdict === "hold" && "bg-warning", row.verdict === "reject" && "bg-destructive"),
						style: { width: `${row.count / total * 100}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1",
					children: votes.filter((v) => v.verdict === row.verdict).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						title: `${AGENT_BY_KEY[v.agent].name} · ${v.confidence}% confidence`,
						className: "rounded-md border px-1.5 py-0.5 text-[10px]",
						style: {
							color: AGENT_BY_KEY[v.agent].color,
							borderColor: `${AGENT_BY_KEY[v.agent].color}44`
						},
						children: AGENT_BY_KEY[v.agent].short
					}, v.agent))
				})
			]
		}, row.verdict))
	});
}
function EvidenceList({ evidence, compact }) {
	if (!evidence?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: cn("space-y-1.5", compact && "space-y-1"),
		children: evidence.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-2 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 shrink-0 rounded border border-primary/30 bg-primary/10 px-1.5 py-px text-[10px] uppercase tracking-wide text-primary",
				children: e.source
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-foreground/85",
				children: [e.label, e.detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted-foreground",
					children: [" — ", e.detail]
				}) : null]
			})]
		}, i))
	});
}
function CouncilSeat({ agentKey, opinion, state, onSelect, selected }) {
	const meta = AGENT_BY_KEY[agentKey];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onSelect,
		disabled: !opinion,
		className: cn("focus-ring group relative w-full overflow-hidden rounded-2xl border bg-card/60 p-4 text-left backdrop-blur transition-all", state === "thinking" && "border-primary/50 shadow-[0_0_0_1px_var(--primary)]", selected ? "border-primary/60 bg-card" : "border-border/70 hover:border-border", !opinion && "cursor-default opacity-80"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-px opacity-70",
				style: { background: `linear-gradient(90deg, transparent, ${meta.color}, transparent)` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentAvatar, {
						agent: agentKey,
						active: state === "thinking"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-semibold",
							children: meta.short
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] text-muted-foreground",
							children: meta.evaluates.slice(0, 3).join(" · ")
						})]
					}),
					opinion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerdictBadge, { verdict: opinion.verdict }) : null
				]
			}),
			state === "thinking" && !opinion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-3/4 animate-pulse rounded bg-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-1/2 animate-pulse rounded bg-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-primary",
						children: "Analysing evidence…"
					})
				]
			}) : null,
			state === "idle" && !opinion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-[11px] text-muted-foreground",
				children: "Waiting for the floor…"
			}) : null,
			opinion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 line-clamp-2 text-xs text-foreground/85",
					children: opinion.headline
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-3 text-[11px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
						label: "Score",
						value: opinion.score,
						color: meta.color
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
						label: "Confidence",
						value: opinion.confidence,
						color: meta.color
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex items-center gap-1 text-[11px] font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100",
					children: ["Open reasoning ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
				})
			] }) : null
		]
	});
}
function Meter({ label, value, color }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums font-medium",
			children: value
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-1 h-1.5 overflow-hidden rounded-full bg-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full rounded-full transition-[width] duration-700",
			style: {
				width: `${value}%`,
				background: color
			}
		})
	})] });
}
function DebateBubble({ turn }) {
	const meta = AGENT_BY_KEY[turn.agent];
	const target = turn.target ? AGENT_BY_KEY[turn.target] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative rounded-xl border border-border/70 bg-card/50 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-y-0 left-0 w-0.5 rounded-l-xl",
				style: { background: meta.color },
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentAvatar, {
						agent: turn.agent,
						size: 28
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold",
						children: meta.short
					}),
					target ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" }),
							" ",
							target.short
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: {
							challenge: "danger",
							support: "success",
							concede: "warning",
							clarify: "info"
						}[turn.stance],
						children: turn.stance
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-[11px] text-muted-foreground",
						children: ["Round ", turn.round]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2.5 flex gap-2 text-sm leading-relaxed text-foreground/90",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: turn.message })]
			}),
			turn.evidence.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceList, {
					evidence: turn.evidence,
					compact: true
				})
			}) : null,
			turn.revised_verdict || typeof turn.revised_confidence === "number" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2.5 flex items-center gap-2 text-[11px] text-warning",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }),
					"Position updated",
					turn.revised_verdict ? ` → ${VERDICT_LABEL[turn.revised_verdict]}` : "",
					typeof turn.revised_confidence === "number" ? ` · confidence ${turn.revised_confidence}%` : ""
				]
			}) : null
		]
	});
}
function ConflictCard({ conflict }) {
	const tone = conflict.severity === "high" ? "danger" : conflict.severity === "medium" ? "warning" : "info";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl border border-warning/30 bg-warning/[0.04] p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-warning" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-semibold",
						children: conflict.topic
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone,
						children: [conflict.severity, " severity"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-[11px] text-muted-foreground",
						children: ["Δ confidence ", conflict.confidence_delta]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-2 sm:grid-cols-2",
				children: conflict.positions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border/60 bg-card/60 p-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentAvatar, {
							agent: p.agent,
							size: 22
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium",
							children: AGENT_BY_KEY[p.agent].short
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs text-muted-foreground",
						children: p.position
					})]
				}, p.agent))
			}),
			conflict.conflicting_evidence.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-1",
				children: conflict.conflicting_evidence.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-3 w-3 shrink-0 text-warning" }), e]
				}, i))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 rounded-lg border border-border/60 bg-background/40 p-2.5 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium text-foreground",
						children: "Resolution: "
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: conflict.resolution
					}),
					conflict.resolved_by ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground",
						children: [
							" (settled by ",
							AGENT_BY_KEY[conflict.resolved_by].short,
							")"
						]
					}) : null
				]
			})
		]
	});
}
function ReasoningGraphView({ graph }) {
	const layout = (0, import_react.useMemo)(() => {
		const w = 720;
		const h = 380;
		const evidence = graph.nodes.filter((n) => n.kind === "evidence");
		const agents = graph.nodes.filter((n) => n.kind === "agent");
		const conflicts = graph.nodes.filter((n) => n.kind === "conflict");
		const pos = /* @__PURE__ */ new Map();
		evidence.forEach((n, i) => pos.set(n.id, {
			x: 70,
			y: 40 + i * 300 / Math.max(1, evidence.length - 1 || 1)
		}));
		agents.forEach((n, i) => pos.set(n.id, {
			x: 330,
			y: 26 + i * 328 / Math.max(1, agents.length - 1 || 1)
		}));
		conflicts.forEach((n, i) => pos.set(n.id, {
			x: 500,
			y: 90 + i * 70
		}));
		pos.set("decision:final", {
			x: 650,
			y: h / 2
		});
		return {
			w,
			h,
			pos
		};
	}, [graph]);
	if (!graph?.nodes?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${layout.w} ${layout.h}`,
			className: "min-w-[680px] w-full",
			role: "img",
			"aria-label": "Reasoning graph",
			children: [graph.edges.map((e, i) => {
				const a = layout.pos.get(e.from);
				const b = layout.pos.get(e.to);
				if (!a || !b) return null;
				const stroke = e.kind === "contradicts" ? "var(--destructive)" : e.kind === "supports" ? "var(--success)" : "var(--border)";
				const mid = (a.x + b.x) / 2;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: `M ${a.x} ${a.y} C ${mid} ${a.y}, ${mid} ${b.y}, ${b.x} ${b.y}`,
					fill: "none",
					stroke,
					strokeWidth: Math.max(.6, Math.min(2.6, e.weight)),
					opacity: e.kind === "informs" ? .45 : .75
				}, i);
			}), graph.nodes.map((n) => {
				const p = layout.pos.get(n.id);
				if (!p) return null;
				const agentKey = n.id.startsWith("agent:") ? n.id.slice(6) : null;
				const color = agentKey && AGENT_BY_KEY[agentKey] ? AGENT_BY_KEY[agentKey].color : n.kind === "decision" ? "var(--primary)" : n.kind === "conflict" ? "var(--warning)" : "var(--muted-foreground)";
				const r = n.kind === "decision" ? 26 : n.kind === "agent" ? 9 : 6;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: p.x,
					cy: p.y,
					r,
					fill: n.kind === "decision" ? "var(--primary)" : color,
					opacity: .85
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: n.kind === "evidence" ? p.x - 12 : p.x + r + 6,
					y: p.y + 3.5,
					textAnchor: n.kind === "evidence" ? "end" : "start",
					fontSize: 10,
					className: "fill-muted-foreground",
					children: n.label
				})] }, n.id);
			})]
		})
	});
}
function WorkflowTimeline({ nodes, activeNode, doneNodes }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "flex gap-1.5 overflow-x-auto pb-1",
		children: nodes.map((n) => {
			const done = doneNodes.has(n.id);
			const active = activeNode === n.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: cn("flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors", done && "border-success/40 bg-success/10 text-success", active && "border-primary/60 bg-primary/10 text-primary", !done && !active && "border-border/60 text-muted-foreground"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 w-1.5 rounded-full", done ? "bg-success" : active ? "animate-ping bg-primary" : "bg-muted-foreground/50") }), n.label]
			}, n.id);
		})
	});
}
createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("1af7cce01c4d17cf7938857ce1a6717fbf5e4d3e57db7921e38d6505189d01ef"));
createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("17c9f30b5c4a12c4b131da63af34115a3f604263f27b8dd2e493425e7950ad7f"));
var listCandidateDebates = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("e65367a5eb9af4a1b7b02b0b4f7637f1e20532864cdc5229913750a4bb47e27c"));
var recordDebateDecision = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("1513b1a25723dc622ea50c9f4866ea1a367835bee47def19f1f28120db4de599"));
var askDebate = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("37f6e1ec41bad96981477cd180ee713033a3c5d575f4b3f914b22d58482be2b6"));
var getCouncilAnalytics = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("37ed2e87ff9d5f5002907644b4229df144618d4aa9dc80333416302445f07072"));
//#endregion
export { DebateBubble as a, VerdictBadge as c, askDebate as d, getCouncilAnalytics as f, CouncilSeat as i, VoteDistribution as l, recordDebateDecision as m, ConflictCard as n, EvidenceList as o, listCandidateDebates as p, ConsensusGauge as r, ReasoningGraphView as s, AgentAvatar as t, WorkflowTimeline as u };
