import { t as supabase } from "./client-CFjc3-zE.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState } from "./ui-kit-8AXO-XKI.mjs";
import { X as GitCompare, xt as BrainCircuit, y as Sparkles } from "../_libs/lucide-react.mjs";
import { t as ConfidenceChip } from "./twin-visuals-DfoKOEXf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/twin-kNhFENjC.js
var import_jsx_runtime = require_jsx_runtime();
function TwinIndex() {
	const { data, isLoading } = useQuery({
		queryKey: ["twin-index"],
		queryFn: async () => {
			const [{ data: candidates, error }, { data: twins, error: tErr }] = await Promise.all([supabase.from("candidates").select("id, full_name, headline, years_experience, location, skills").order("created_at", { ascending: false }).limit(200), supabase.from("candidate_twins").select("candidate_id, version, overall_confidence, reliability, created_at, is_simulation").eq("is_simulation", false).order("created_at", { ascending: false })]);
			if (error) throw new Error(error.message);
			if (tErr) throw new Error(tErr.message);
			const latest = /* @__PURE__ */ new Map();
			for (const t of twins ?? []) if (!latest.has(t.candidate_id)) latest.set(t.candidate_id, t);
			return (candidates ?? []).map((c) => ({
				...c,
				twin: latest.get(c.id) ?? null
			}));
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Predictive intelligence",
		title: "AI Hiring Digital Twin",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/twin/compare",
			className: "btn-ghost focus-ring",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitCompare, { className: "size-4" }), "Compare candidates"]
		}),
		description: "A calibrated model of every candidate's future: DNA dimensions, promotion path, retention, burnout, team chemistry and risk — each prediction carrying its own evidence, confidence and decision path."
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 5,
		label: "Loading talent pool…"
	}) : (data ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "size-6" }),
		title: "No candidates to model yet",
		description: "Upload resumes to a job pipeline first — the Digital Twin builds its forecast from real screening, interview and communication evidence."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
		children: data?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/twin/$candidateId",
			params: { candidateId: c.id },
			className: "twin-card twin-card-hover focus-ring block p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-display text-sm font-semibold",
							children: c.full_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 truncate text-xs text-muted-foreground",
							children: c.headline || "No headline parsed"
						})]
					}), c.twin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: c.twin.reliability === "high" ? "success" : c.twin.reliability === "low" ? "warning" : "accent",
						children: ["v", c.twin.version]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "neutral",
						children: "No twin"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						c.years_experience,
						" yrs · ",
						c.location || "location unknown",
						" · ",
						(c.skills ?? []).length,
						" skills"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-between",
					children: [c.twin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceChip, { value: Number(c.twin.overall_confidence) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 text-[11px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), "Generate a forecast"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium twin-gradient-text",
						children: "Open twin →"
					})]
				})
			]
		}, c.id))
	})] });
}
//#endregion
export { TwinIndex as component };
