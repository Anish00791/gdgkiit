import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { n as recordAudit, t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { n as useAuth } from "./use-auth-jlAZb80l.mjs";
import { N as Plus, p as Trash2, q as LoaderCircle, t as X, tt as FileText } from "../_libs/lucide-react.mjs";
import { a as usedVariables, n as TEMPLATE_VARIABLES, r as renderTemplate, t as EMAIL_KINDS } from "./templates-C60saJCQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/templates-BY3GFPRF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SAMPLE = {
	candidate_name: "Amara Okafor",
	candidate_first_name: "Amara",
	job_title: "Senior Backend Engineer",
	department: "Platform",
	location: "Remote",
	stage: "Interview",
	match_score: "87/100",
	interview_round: "Technical deep dive",
	interview_date: "Tuesday 12 May, 14:00 CET",
	meeting_link: "https://meet.example.com/hireflow",
	salary: "€120,000",
	start_date: "1 July",
	recruiter_name: "Jordan Blake",
	company: "HireFlow"
};
var BLANK = {
	id: "",
	name: "",
	kind: "interview_invite",
	subject: "",
	body: "",
	description: ""
};
function TemplatesPage() {
	const qc = useQueryClient();
	const { canWrite } = useAuth();
	const [form, setForm] = (0, import_react.useState)(null);
	const { data, isLoading } = useQuery({
		queryKey: ["email_templates"],
		queryFn: async () => {
			const { data, error } = await supabase.from("email_templates").select("*").order("created_at");
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const save = useMutation({
		mutationFn: async () => {
			if (!form) return;
			if (form.name.trim().length < 2) throw new Error("Give the template a name.");
			if (form.subject.trim().length < 3) throw new Error("Add a subject line.");
			if (form.body.trim().length < 20) throw new Error("Add a message body.");
			const { data: userRes } = await supabase.auth.getUser();
			const payload = {
				name: form.name.trim(),
				kind: form.kind,
				subject: form.subject,
				body: form.body,
				description: form.description || null
			};
			if (form.id) {
				const { error } = await supabase.from("email_templates").update(payload).eq("id", form.id);
				if (error) throw new Error(error.message);
				await recordAudit({
					action: "template.update",
					entity_type: "email_template",
					entity_id: form.id,
					summary: `Updated the “${payload.name}” email template.`
				});
			} else {
				const { data: row, error } = await supabase.from("email_templates").insert({
					...payload,
					created_by: userRes.user?.id ?? null
				}).select().single();
				if (error) throw new Error(error.message);
				await recordAudit({
					action: "template.create",
					entity_type: "email_template",
					entity_id: row.id,
					summary: `Created the “${payload.name}” email template for ${humanise(payload.kind).toLowerCase()} messages.`,
					details: { variables: usedVariables(payload.subject, payload.body) }
				});
			}
		},
		onSuccess: () => {
			toast.success("Template saved");
			setForm(null);
			qc.invalidateQueries({ queryKey: ["email_templates"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const remove = useMutation({
		mutationFn: async (t) => {
			const { error } = await supabase.from("email_templates").delete().eq("id", t.id);
			if (error) throw new Error(error.message);
			await recordAudit({
				action: "template.delete",
				entity_type: "email_template",
				entity_id: t.id,
				summary: `Deleted the “${t.name}” email template.`
			});
		},
		onSuccess: () => {
			toast.success("Template deleted");
			qc.invalidateQueries({ queryKey: ["email_templates"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Communication",
			title: "Email templates",
			description: "Write once, reuse everywhere. Placeholders like {{candidate_name}} are filled from the live application when a draft is created, and every send is approved and audited.",
			actions: canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setForm({ ...BLANK }),
				className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5",
				style: {
					backgroundImage: "var(--gradient-primary)",
					color: "var(--primary-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New template"]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: "neutral",
				children: "Read-only access"
			})
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 4,
			label: "Loading templates…"
		}) : (data ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-6" }),
			title: "No templates yet",
			description: "Create an interview invite, rejection and offer template so every candidate message stays on-brand and consistent.",
			...canWrite ? { action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setForm({ ...BLANK }),
				className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold",
				style: {
					backgroundImage: "var(--gradient-primary)",
					color: "var(--primary-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New template"]
			}) } : {}
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: (data ?? []).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "panel flex flex-col p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "truncate font-display text-base font-semibold",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: t.subject
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "accent",
							children: humanise(t.kind)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 line-clamp-3 whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground",
						children: t.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-1",
						children: usedVariables(t.subject, t.body).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px]",
							children: `{{${v}}}`
						}, v))
					}),
					canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex gap-2 border-t border-border pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setForm({
								id: t.id,
								name: t.name,
								kind: t.kind,
								subject: t.subject,
								body: t.body,
								description: t.description ?? ""
							}),
							className: "focus-ring flex-1 rounded-lg bg-secondary px-3 py-2 text-xs font-medium hover:bg-surface-2",
							children: "Edit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => remove.mutate(t),
							"aria-label": `Delete ${t.name}`,
							className: "focus-ring rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground hover:border-destructive/50 hover:text-destructive",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
						})]
					}) : null
				]
			}, t.id))
		}),
		form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel rise-in my-6 w-full max-w-3xl rounded-2xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: form.id ? "Edit template" : "New template"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Insert a placeholder by clicking it — it is replaced with real application data at draft time."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setForm(null),
							className: "focus-ring rounded-md p-2",
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "tpl-name",
							className: "mb-1.5 block text-xs font-medium text-muted-foreground",
							children: "Template name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "tpl-name",
							value: form.name,
							onChange: (e) => setForm({
								...form,
								name: e.target.value
							}),
							placeholder: "Technical interview invite",
							className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "tpl-kind",
							className: "mb-1.5 block text-xs font-medium text-muted-foreground",
							children: "Used for"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "tpl-kind",
							value: form.kind,
							onChange: (e) => setForm({
								...form,
								kind: e.target.value
							}),
							className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none",
							children: EMAIL_KINDS.map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: v,
								children: l
							}, v))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "tpl-subject",
						className: "mb-1.5 mt-4 block text-xs font-medium text-muted-foreground",
						children: "Subject"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "tpl-subject",
						value: form.subject,
						onChange: (e) => setForm({
							...form,
							subject: e.target.value
						}),
						placeholder: "{{job_title}} at {{company}} — next step",
						className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "tpl-body",
						className: "mb-1.5 mt-4 block text-xs font-medium text-muted-foreground",
						children: "Body"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "tpl-body",
						rows: 10,
						value: form.body,
						onChange: (e) => setForm({
							...form,
							body: e.target.value
						}),
						placeholder: "Hi {{candidate_first_name}},\n\n…",
						className: "focus-ring w-full resize-y rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm leading-relaxed outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-1.5",
						children: TEMPLATE_VARIABLES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setForm({
								...form,
								body: `${form.body}{{${v.key}}}`
							}),
							className: "focus-ring rounded-md bg-secondary px-2 py-1 font-mono text-[10px] hover:bg-surface-2",
							title: v.label,
							children: `{{${v.key}}}`
						}, v.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 rounded-xl border border-border bg-surface-2/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
								children: "Live preview"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm font-semibold",
								children: renderTemplate(form.subject, SAMPLE) || "(no subject)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground",
								children: renderTemplate(form.body, SAMPLE) || "(empty body)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setForm(null),
							className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => save.mutate(),
							disabled: save.isPending,
							className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60",
							style: {
								backgroundImage: "var(--gradient-primary)",
								color: "var(--primary-foreground)"
							},
							children: [save.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Save template"]
						})]
					})
				]
			})
		}) : null
	] });
}
//#endregion
export { TemplatesPage as component };
