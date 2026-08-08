import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { D as ScrollText, E as Search } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audit-D8dev0lT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuditPage() {
	const [q, setQ] = (0, import_react.useState)("");
	const [actor, setActor] = (0, import_react.useState)("all");
	const { data, isLoading } = useQuery({
		queryKey: ["audit"],
		queryFn: async () => {
			const { data, error } = await supabase.from("audit_events").select("*").order("created_at", { ascending: false }).limit(500);
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const rows = (data ?? []).filter((e) => (actor === "all" || e.actor_type === actor) && `${e.action} ${e.summary} ${e.entity_type}`.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Governance",
			title: "Audit trail",
			description: "Track A requires traceability. Every automated step and every human override writes an immutable event here, with the model used and the payload that justified it."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 flex flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-w-[220px] flex-1 max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Filter events…",
					"aria-label": "Filter audit events",
					className: "focus-ring w-full rounded-xl border border-input bg-surface py-2.5 pl-10 pr-3 text-sm outline-none"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 rounded-xl border border-border bg-surface p-1",
				children: [
					"all",
					"agent",
					"human"
				].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setActor(a),
					className: `focus-ring rounded-lg px-3 py-1.5 text-xs capitalize transition-colors ${actor === a ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`,
					children: a
				}, a))
			})]
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 8,
			label: "Loading audit events…"
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "size-6" }),
			title: "No events match",
			description: "Activity will appear here as you work."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "panel divide-y divide-border",
			children: rows.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-start gap-4 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: e.actor_type === "agent" ? "accent" : "success",
						children: e.actor_type
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: e.summary
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-[11px] text-muted-foreground",
							children: [
								e.action,
								" · ",
								humanise(e.entity_type),
								e.model ? ` · ${e.model}` : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
						className: "shrink-0 text-xs text-muted-foreground",
						children: new Date(e.created_at).toLocaleString()
					})
				]
			}, e.id))
		})
	] });
}
//#endregion
export { AuditPage as component };
