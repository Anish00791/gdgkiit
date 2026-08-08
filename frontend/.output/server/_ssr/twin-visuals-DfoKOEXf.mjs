import { o as __toESM } from "../_runtime.mjs";
import { a as performance_default } from "../_libs/h3+rou3+srvx+unenv.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as PolarGrid, i as PolarRadiusAxis, n as Radar, o as ResponsiveContainer, r as PolarAngleAxis, t as RadarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/twin-visuals-DfoKOEXf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Digital Twin visual primitives — radar, gauges, bars and timelines.
* Presentation only: every number arrives from a persisted AI inference.
*/
var clamp = (n, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, Math.round(Number(n) || 0)));
/** Colour band for a score. `invert` treats high values as bad (risk metrics). */
function toneFor(value, invert = false) {
	const v = invert ? 100 - value : value;
	if (v >= 75) return "var(--success)";
	if (v >= 55) return "var(--twin-cyan)";
	if (v >= 40) return "var(--warning)";
	return "var(--destructive)";
}
/** Counts up to `value` once mounted so every figure animates in. */
function useCountUp(value, duration = 800) {
	const [n, setN] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let raf = 0;
		const start = performance_default.now();
		const tick = (t) => {
			const p = Math.min(1, (t - start) / duration);
			setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [value, duration]);
	return n;
}
function TwinRadar({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-[340px] w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
				data,
				outerRadius: "76%",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
						name: "Confidence",
						dataKey: "confidence",
						stroke: "var(--twin-violet)",
						strokeDasharray: "4 4",
						fill: "var(--twin-violet)",
						fillOpacity: .08,
						isAnimationActive: true,
						animationDuration: 900
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
						name: "Score",
						dataKey: "score",
						stroke: "var(--twin-blue)",
						strokeWidth: 2,
						fill: "var(--twin-cyan)",
						fillOpacity: .22,
						isAnimationActive: true,
						animationDuration: 1100
					})
				]
			})
		})
	});
}
/** Semicircular gauge used for burnout, risk and acceptance metrics. */
function Gauge({ value, label, caption, invert = false, size = 148 }) {
	const v = clamp(value);
	const shown = useCountUp(v);
	const r = size / 2 - 12;
	const circumference = Math.PI * r;
	const offset = circumference * (1 - shown / 100);
	const color = toneFor(v, invert);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size / 2 + 14,
				viewBox: `0 0 ${size} ${size / 2 + 14}`,
				role: "img",
				"aria-label": `${label}: ${v}%`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: `M 12 ${size / 2} A ${r} ${r} 0 0 1 ${size - 12} ${size / 2}`,
						fill: "none",
						stroke: "var(--surface-2)",
						strokeWidth: 11,
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: `M 12 ${size / 2} A ${r} ${r} 0 0 1 ${size - 12} ${size / 2}`,
						fill: "none",
						stroke: color,
						strokeWidth: 11,
						strokeLinecap: "round",
						strokeDasharray: circumference,
						strokeDashoffset: offset
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
						x: size / 2,
						y: size / 2 - 6,
						textAnchor: "middle",
						className: "font-display",
						style: {
							fill: "var(--foreground)",
							fontSize: 22,
							fontWeight: 600
						},
						children: [shown, "%"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-center text-xs font-medium",
				children: label
			}),
			caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-center text-[11px] text-muted-foreground",
				children: caption
			}) : null
		]
	});
}
/** Horizontal meter with an optional projected value (skill evolution). */
function MetricBar({ label, value, projected, invert = false, suffix = "%", note }) {
	const v = clamp(value);
	const p = projected === void 0 ? void 0 : clamp(projected);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-mono text-muted-foreground",
				children: [
					v,
					suffix,
					p !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" → ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: { color: "var(--twin-cyan)" },
						children: [p, suffix]
					})] }) : null
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2",
			children: p !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "twin-grow absolute inset-y-0 left-0 rounded-full opacity-40",
					style: {
						width: `${p}%`,
						backgroundImage: "var(--gradient-twin)"
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "twin-grow absolute inset-y-0 left-0 rounded-full",
					style: {
						width: `${v}%`,
						background: toneFor(v, invert)
					}
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "twin-grow h-full rounded-full",
				style: {
					width: `${v}%`,
					background: toneFor(v, invert)
				}
			})
		}),
		note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
			children: note
		}) : null
	] });
}
function ConfidenceChip({ value }) {
	const v = clamp(value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
		style: {
			borderColor: `color-mix(in oklab, ${toneFor(v)} 45%, transparent)`,
			color: toneFor(v)
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "size-1.5 rounded-full",
				style: { background: toneFor(v) }
			}),
			v,
			"% confidence"
		]
	});
}
function SectionTitle({ title, description, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-4 flex flex-wrap items-end justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-base font-semibold tracking-tight",
			children: title
		}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: description
		}) : null] }), right]
	});
}
//#endregion
export { TwinRadar as a, useCountUp as c, SectionTitle as i, Gauge as n, clamp as o, MetricBar as r, toneFor as s, ConfidenceChip as t };
