import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { r as Slot, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { c as RECOMMENDATION_LABEL, s as NEGATIVE_METRICS } from "./interview-CUYuDPD8.mjs";
import { a as PolarGrid, i as PolarRadiusAxis, n as Radar, o as ResponsiveContainer, r as PolarAngleAxis, t as RadarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-ZZCqcWR4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function metricTone(key, value) {
	const good = NEGATIVE_METRICS.has(key) ? 100 - value : value;
	if (good >= 75) return "text-emerald-300";
	if (good >= 55) return "text-[color:var(--twin-cyan)]";
	if (good >= 40) return "text-amber-300";
	return "text-rose-300";
}
function barColor(key, value) {
	const good = NEGATIVE_METRICS.has(key) ? 100 - value : value;
	if (good >= 75) return "bg-emerald-400/80";
	if (good >= 55) return "bg-[color:var(--twin-cyan)]/80";
	if (good >= 40) return "bg-amber-400/80";
	return "bg-rose-400/80";
}
function MetricBar({ label, value, hint, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("text-muted-foreground", compact ? "text-[11px]" : "text-xs"),
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("font-mono tabular-nums", compact ? "text-[11px]" : "text-xs", metricTone(label, value)),
					children: Math.round(value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 w-full overflow-hidden rounded-full bg-white/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("h-full rounded-full transition-all duration-700", barColor(label, value)),
					style: { width: `${Math.max(2, Math.min(100, value))}%` }
				})
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] leading-snug text-muted-foreground/70",
				children: hint
			}) : null
		]
	});
}
function SignalGrid({ title, data, columns = 2 }) {
	const entries = Object.entries(data ?? {}).filter(([, v]) => typeof v === "number");
	if (!entries.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium text-foreground/80",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-[11px] text-muted-foreground",
			children: "No readings captured yet."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-xs font-medium tracking-wide text-foreground/80 uppercase",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("grid gap-3", columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"),
			children: entries.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
				label: k,
				value: v,
				compact: true
			}, k))
		})]
	});
}
function CompetencyRadar({ entries }) {
	if (!entries.length) return null;
	const data = entries.map((e) => ({
		subject: e.key,
		value: e.value
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-[300px] w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
				data,
				outerRadius: "72%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "rgba(255,255,255,0.08)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
						dataKey: "subject",
						tick: {
							fill: "rgba(255,255,255,0.55)",
							fontSize: 10
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarRadiusAxis, {
						domain: [0, 100],
						tick: false,
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
						dataKey: "value",
						stroke: "var(--twin-cyan)",
						fill: "var(--twin-blue)",
						fillOpacity: .32,
						strokeWidth: 2,
						isAnimationActive: true
					})
				]
			})
		})
	});
}
function EmotionStrip({ emotion }) {
	const entries = Object.entries(emotion ?? {}).sort((a, b) => b[1] - a[1]);
	if (!entries.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children: entries.slice(0, 6).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] tracking-wide text-foreground/75 capitalize",
			children: [
				k,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-muted-foreground",
					children: Math.round(v)
				})
			]
		}, k))
	});
}
function FeedbackChip({ text }) {
	const lower = text.toLowerCase();
	const negative = /slow|fast|filler|nervous|vague|unclear|avoid|weak|shallow|too |lack/.test(lower);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("animate-in fade-in slide-in-from-bottom-1 rounded-lg border px-3 py-1.5 text-xs backdrop-blur", negative ? "border-amber-400/25 bg-amber-400/10 text-amber-200" : "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"),
		children: text
	});
}
function RecommendationBadge({ decision, confidence }) {
	const key = decision ?? "hold";
	const tone = {
		strong_hire: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
		hire: "border-[color:var(--twin-cyan)]/30 bg-[color:var(--twin-cyan)]/10 text-[color:var(--twin-cyan)]",
		hold: "border-amber-400/30 bg-amber-400/10 text-amber-200",
		reject: "border-rose-400/30 bg-rose-400/10 text-rose-200"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("rounded-full border px-3 py-1 text-xs font-medium", tone[key] ?? tone["hold"]),
		children: [RECOMMENDATION_LABEL[key] ?? "Hold", typeof confidence === "number" ? ` · ${Math.round(confidence)}% confidence` : ""]
	});
}
function HeatmapStrip({ points, onSelect }) {
	if (!points.length) return null;
	const tone = {
		exceptional: "from-emerald-400/70 to-emerald-400/20",
		excelled: "from-[color:var(--twin-cyan)]/70 to-[color:var(--twin-cyan)]/15",
		struggled: "from-amber-400/70 to-amber-400/15",
		nervous: "from-rose-400/70 to-rose-400/15"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
		children: points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onSelect?.(p.turn_index),
			className: "group rounded-xl border border-white/8 bg-white/[0.02] p-3 text-left transition hover:border-white/20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("mb-2 h-1.5 w-full rounded-full bg-gradient-to-r", tone[p.kind] ?? tone["excelled"]) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-foreground/85",
					children: [
						"Q",
						p.turn_index + 1,
						" · ",
						p.label
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[11px] leading-snug text-muted-foreground",
					children: p.note
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 font-mono text-[11px] text-muted-foreground/70",
					children: [Math.round(p.score), "/100"]
				})
			]
		}, `${p.turn_index}-${p.label}`))
	});
}
function WaveMeter({ level, active }) {
	const bars = 28;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-10 items-end gap-[3px]",
		children: Array.from({ length: bars }).map((_, i) => {
			const wave = active ? Math.max(6, level * (.45 + .55 * Math.abs(Math.sin(i / bars * Math.PI * 2)))) : 4;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("w-[3px] rounded-full transition-all duration-150", active ? "bg-[color:var(--twin-cyan)]" : "bg-white/12"),
				style: { height: `${Math.min(100, wave)}%` }
			}, i);
		})
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
//#endregion
export { HeatmapStrip as a, SignalGrid as c, FeedbackChip as i, WaveMeter as l, CompetencyRadar as n, MetricBar as o, EmotionStrip as r, RecommendationBadge as s, Button as t };
