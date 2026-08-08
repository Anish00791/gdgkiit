import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { n as recordAudit, t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { n as useAuth } from "./use-auth-jlAZb80l.mjs";
import { T as Send, W as Mail, t as X } from "../_libs/lucide-react.mjs";
import { i as unresolvedVariables, o as varsForApplication, r as renderTemplate } from "./templates-C60saJCQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/emails-Di9pWrYI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EmailsPage() {
	const qc = useQueryClient();
	const { canWrite } = useAuth();
	const [open, setOpen] = (0, import_react.useState)(null);
	const [subject, setSubject] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [templateId, setTemplateId] = (0, import_react.useState)("");
	const { data, isLoading } = useQuery({
		queryKey: ["emails"],
		queryFn: async () => {
			const { data, error } = await supabase.from("emails").select("*, application:applications(id, stage, match_score, job:jobs(id,title,department,location), candidate:candidates(full_name,email))").order("created_at", { ascending: false });
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const { data: templates } = useQuery({
		queryKey: ["email_templates"],
		queryFn: async () => {
			const { data, error } = await supabase.from("email_templates").select("*").order("name");
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const openDraft = (e) => {
		setOpen(e);
		setSubject(e.subject ?? "");
		setBody(e.body ?? "");
		setTemplateId(e.template_id ?? "");
	};
	const applyTemplate = (id) => {
		setTemplateId(id);
		const tpl = (templates ?? []).find((t) => t.id === id);
		if (!tpl || !open) return;
		const vars = {
			...varsForApplication(open.application),
			...open.variables && typeof open.variables === "object" ? open.variables : {},
			recruiter_name: "The HireFlow Talent Team"
		};
		setSubject(renderTemplate(tpl.subject, vars));
		setBody(renderTemplate(tpl.body, vars));
		const missing = unresolvedVariables(vars, tpl.subject, tpl.body);
		if (missing.length) toast.warning(`Fill in manually: ${missing.join(", ")}`);
	};
	const save = useMutation({
		mutationFn: async ({ status }) => {
			const { data: userRes } = await supabase.auth.getUser();
			const tpl = (templates ?? []).find((t) => t.id === templateId);
			const { error } = await supabase.from("emails").update({
				subject,
				body,
				status,
				template_id: templateId || null,
				template_name: tpl?.name ?? null,
				...status === "sent" ? {
					sent_at: (/* @__PURE__ */ new Date()).toISOString(),
					approved_at: (/* @__PURE__ */ new Date()).toISOString(),
					approved_by: userRes.user?.id ?? null,
					delivery_note: "Approved by a human reviewer in the HireFlow approval queue."
				} : {}
			}).eq("id", open.id);
			if (error) throw new Error(error.message);
			if (status === "sent") {
				const { error: apErr } = await supabase.from("approvals").insert({
					application_id: open.application?.id ?? null,
					entity_type: "email",
					entity_id: open.id,
					decision: "approved",
					decided_by: userRes.user?.id ?? null,
					previous_value: {
						subject: open.subject,
						body: open.body,
						status: open.status
					},
					new_value: {
						subject,
						body,
						status: "sent",
						template: tpl?.name ?? null
					},
					comment: `Approved sending the ${humanise(open.kind).toLowerCase()} message to ${open.application?.candidate?.full_name ?? "the candidate"}.`
				});
				if (apErr) throw new Error(apErr.message);
			}
			await recordAudit({
				action: status === "sent" ? "email.approve_send" : "email.edit",
				entity_type: "email",
				entity_id: open.id,
				job_id: open.application?.job?.id ?? null,
				summary: status === "sent" ? `Human approved and sent the ${humanise(open.kind).toLowerCase()} email to ${open.application?.candidate?.full_name}${tpl ? ` using the “${tpl.name}” template` : ""}.` : `Edited the ${humanise(open.kind).toLowerCase()} draft for ${open.application?.candidate?.full_name}.`,
				details: {
					template: tpl?.name ?? null,
					subject
				}
			});
		},
		onSuccess: (_r, v) => {
			toast.success(v.status === "sent" ? "Email approved, sent and logged in the approval trail" : "Draft saved");
			setOpen(null);
			qc.invalidateQueries({ queryKey: ["emails"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Communication",
			title: "Candidate emails",
			description: "The agent drafts; a human edits and approves. No message ever leaves this workspace without a recorded human decision."
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 4,
			label: "Loading drafts…"
		}) : (data ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-6" }),
			title: "No drafts yet",
			description: "Draft an email from a candidate review panel or an approved offer, and it will appear here for approval."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "panel overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: data?.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-4 px-5 py-4 hover:bg-surface-2/50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: e.subject || "(no subject)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: [
									e.application?.candidate?.full_name,
									" · ",
									e.to_email || "no address",
									" · ",
									e.application?.job?.title
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "neutral",
							children: humanise(e.kind)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: e.status === "sent" ? "success" : e.status === "approved" ? "accent" : "warning",
							children: humanise(e.status)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => openDraft(e),
							className: "focus-ring rounded-lg bg-secondary px-3 py-2 text-xs font-medium hover:bg-surface-2",
							children: e.status === "sent" ? "View" : "Review"
						})
					]
				}, e.id))
			})
		}),
		open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel rise-in w-full max-w-2xl rounded-2xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-lg font-semibold",
							children: [humanise(open.kind), " email"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								"To ",
								open.application?.candidate?.full_name,
								" · ",
								open.to_email || "no address on file"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpen(null),
							className: "focus-ring rounded-md p-2",
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					canWrite && open.status !== "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "tpl",
							className: "mb-1.5 mt-6 block text-xs font-medium text-muted-foreground",
							children: "Apply a reusable template"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "tpl",
							value: templateId,
							onChange: (ev) => applyTemplate(ev.target.value),
							className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No template — keep the current wording"
							}), (templates ?? []).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: t.id,
								children: [
									t.name,
									" (",
									humanise(t.kind),
									")"
								]
							}, t.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-[11px] text-muted-foreground",
							children: "Placeholders are filled from this application. You can still edit everything before approving."
						})
					] }) : open.template_name ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-xs text-muted-foreground",
						children: [
							"Sent from the “",
							open.template_name,
							"” template."
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "subj",
						className: "mb-1.5 mt-6 block text-xs font-medium text-muted-foreground",
						children: "Subject"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "subj",
						value: subject,
						disabled: !canWrite || open.status === "sent",
						onChange: (ev) => setSubject(ev.target.value),
						className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "bd",
						className: "mb-1.5 mt-4 block text-xs font-medium text-muted-foreground",
						children: "Body"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "bd",
						rows: 14,
						value: body,
						disabled: !canWrite || open.status === "sent",
						onChange: (ev) => setBody(ev.target.value),
						className: "focus-ring w-full resize-y rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm leading-relaxed outline-none"
					}),
					canWrite && open.status !== "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => save.mutate({ status: "draft" }),
							disabled: save.isPending,
							className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm disabled:opacity-60",
							children: "Save draft"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => save.mutate({ status: "sent" }),
							disabled: save.isPending,
							className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60",
							style: {
								backgroundImage: "var(--gradient-primary)",
								color: "var(--primary-foreground)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), "Approve & send"]
						})]
					}) : null
				]
			})
		}) : null
	] });
}
//#endregion
export { EmailsPage as component };
