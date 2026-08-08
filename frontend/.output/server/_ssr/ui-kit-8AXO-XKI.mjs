import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-kit-8AXO-XKI.js
var import_jsx_runtime = require_jsx_runtime();
function PageHeader({ eyebrow, title, description, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary",
					children: eyebrow
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold text-foreground sm:text-3xl",
					children: title
				}),
				description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground",
					children: description
				}) : null
			]
		}), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: actions
		}) : null]
	});
}
function StatCard({ label, value, hint, icon, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel lift rise-in p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground",
					children: label
				}), icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("grid size-9 place-items-center rounded-lg", {
						default: "text-muted-foreground bg-muted",
						primary: "text-primary bg-primary/12",
						accent: "text-accent bg-accent/12",
						success: "text-success bg-success/12",
						warning: "text-warning bg-warning/12"
					}[tone]),
					children: icon
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-display text-3xl font-semibold tabular-nums text-foreground",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-xs text-muted-foreground",
				children: hint
			}) : null
		]
	});
}
function EmptyState({ icon, title, description, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel flex flex-col items-center justify-center gap-3 px-6 py-14 text-center",
		children: [
			icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary",
				children: icon
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg font-semibold text-foreground",
				children: title
			}),
			description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm text-muted-foreground",
				children: description
			}) : null,
			action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2",
				children: action
			}) : null
		]
	});
}
function LoadingPanel({ rows = 4, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel space-y-3 p-5",
		"aria-busy": "true",
		"aria-live": "polite",
		children: [label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: label
		}) : null, Array.from({ length: rows }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "shimmer h-11 rounded-lg bg-muted/60" }, i))]
	});
}
function ScoreRing({ score, size = 64 }) {
	const value = Math.max(0, Math.min(100, Math.round(score ?? 0)));
	const stroke = size < 56 ? 5 : 6;
	const r = (size - stroke) / 2;
	const c = 2 * Math.PI * r;
	const tone = value >= 75 ? "var(--success)" : value >= 50 ? "var(--primary)" : "var(--destructive)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative shrink-0",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: size,
			height: size,
			className: "-rotate-90",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r,
				stroke: "var(--border)",
				strokeWidth: stroke,
				fill: "none"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r,
				stroke: tone,
				strokeWidth: stroke,
				fill: "none",
				strokeLinecap: "round",
				strokeDasharray: c,
				strokeDashoffset: c - value / 100 * c,
				style: { transition: "stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1)" }
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 grid place-items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-sm font-semibold tabular-nums",
				style: { color: tone },
				children: score === null || score === void 0 ? "—" : value
			})
		})]
	});
}
var PILL_TONES = {
	neutral: "bg-muted text-muted-foreground border-border",
	primary: "bg-primary/12 text-primary border-primary/30",
	accent: "bg-accent/12 text-accent border-accent/30",
	success: "bg-success/12 text-success border-success/30",
	warning: "bg-warning/12 text-warning border-warning/30",
	danger: "bg-destructive/12 text-destructive border-destructive/30",
	info: "bg-info/12 text-info border-info/30"
};
function Pill({ children, tone = "neutral", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize", PILL_TONES[tone], className),
		children
	});
}
var STAGE_TONE = {
	screening: "info",
	shortlisted: "primary",
	interviewing: "accent",
	offer: "warning",
	hired: "success",
	rejected: "danger"
};
var STATUS_TONE = {
	pending_review: "warning",
	approved: "success",
	rejected: "danger",
	on_hold: "neutral",
	draft: "neutral",
	sent: "success",
	scheduled: "info",
	completed: "success",
	cancelled: "danger",
	pending: "warning"
};
function humanise(value) {
	if (!value) return "—";
	return value.replace(/_/g, " ");
}
function InlineAlert({ tone = "warning", title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-xl border px-4 py-3", {
			warning: "border-warning/35 bg-warning/8 text-warning",
			danger: "border-destructive/35 bg-destructive/8 text-destructive",
			info: "border-info/35 bg-info/8 text-info",
			success: "border-success/35 bg-success/8 text-success"
		}[tone]),
		role: "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold",
			children: title
		}), children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 text-xs leading-relaxed opacity-90",
			children
		}) : null]
	});
}
//#endregion
export { Pill as a, ScoreRing as c, PageHeader as i, StatCard as l, InlineAlert as n, STAGE_TONE as o, LoadingPanel as r, STATUS_TONE as s, EmptyState as t, humanise as u };
