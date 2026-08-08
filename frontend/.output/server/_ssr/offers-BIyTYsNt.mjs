import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { t as draftEmail } from "./agents.functions-DrAD3VOn.mjs";
import { n as recordAudit, t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { n as useAuth } from "./use-auth-jlAZb80l.mjs";
import { Ct as BadgeCheck, N as Plus, Z as Gavel, q as LoaderCircle, t as X, ut as CircleSlash } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/offers-BIyTYsNt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LEVELS = [
	"Hiring manager",
	"Department head",
	"Finance"
];
function OffersPage() {
	const qc = useQueryClient();
	const { canWrite } = useAuth();
	const [creating, setCreating] = (0, import_react.useState)(false);
	const { data, isLoading } = useQuery({
		queryKey: ["offers"],
		queryFn: async () => {
			const [offers, apps] = await Promise.all([supabase.from("offers").select("*, approvals:offer_approvals(*), application:applications(id, stage, job:jobs(id,title), candidate:candidates(full_name,email))").order("created_at", { ascending: false }), supabase.from("applications").select("id, stage, job:jobs(id,title,salary_min,salary_max), candidate:candidates(full_name)").in("stage", [
				"interviewing",
				"shortlisted",
				"offer"
			])]);
			if (offers.error) throw new Error(offers.error.message);
			if (apps.error) throw new Error(apps.error.message);
			return {
				offers: offers.data ?? [],
				apps: apps.data ?? []
			};
		}
	});
	const decide = useMutation({
		mutationFn: async ({ offer, decision }) => {
			const { data: userRes } = await supabase.auth.getUser();
			const level = offer.current_level;
			const { error } = await supabase.from("offer_approvals").insert({
				offer_id: offer.id,
				level,
				level_name: LEVELS[level - 1] ?? `Level ${level}`,
				decision,
				decided_by: userRes.user?.id ?? null,
				decided_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			if (error) throw new Error(error.message);
			const isFinal = decision === "approved" && level >= offer.total_levels;
			const patch = decision === "rejected" ? { status: "rejected" } : isFinal ? { status: "approved" } : { current_level: level + 1 };
			const { error: upErr } = await supabase.from("offers").update(patch).eq("id", offer.id);
			if (upErr) throw new Error(upErr.message);
			if (isFinal) await supabase.from("applications").update({ stage: "offer" }).eq("id", offer.application_id);
			await recordAudit({
				action: `offer.${decision}`,
				entity_type: "offer",
				entity_id: offer.id,
				job_id: offer.application?.job?.id ?? null,
				summary: `${LEVELS[level - 1] ?? `Level ${level}`} ${decision} the offer for ${offer.application?.candidate?.full_name}${isFinal ? " — offer fully approved" : ""}.`,
				details: {
					level,
					decision
				}
			});
		},
		onSuccess: () => {
			toast.success("Approval recorded");
			qc.invalidateQueries({ queryKey: ["offers"] });
			qc.invalidateQueries({ queryKey: ["dashboard"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const sendDraft = useMutation({
		mutationFn: async (offer) => draftEmail({ data: {
			applicationId: offer.application_id,
			kind: "offer"
		} }),
		onSuccess: () => toast.success("Offer email drafted — review it under Emails"),
		onError: (e) => toast.error(errorMessage(e))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Closing",
			title: "Offer approvals",
			description: "Offers move through three human approval levels. Nothing reaches a candidate until every level has signed off, and each signature is stored permanently.",
			actions: canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setCreating(true),
				disabled: !(data?.apps ?? []).length,
				className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-50",
				style: {
					backgroundImage: "var(--gradient-primary)",
					color: "var(--primary-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New offer"]
			}) : null
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 4,
			label: "Loading offers…"
		}) : (data?.offers ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "size-6" }),
			title: "No offers yet",
			description: "Once a candidate clears their interview loop, raise an offer here to start the multi-level approval chain."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: data?.offers.map((offer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "panel p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "truncate font-display text-base font-semibold",
								children: offer.application?.candidate?.full_name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: offer.application?.job?.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: offer.status === "approved" ? "success" : offer.status === "rejected" ? "danger" : "warning",
							children: humanise(offer.status)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-2 gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Compensation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-0.5 font-mono",
								children: offer.salary ? `${offer.currency} ${Number(offer.salary).toLocaleString()}` : "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Start date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-0.5 font-mono",
								children: offer.start_date ?? "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Equity"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-0.5 font-mono",
								children: offer.equity || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Approval level"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "mt-0.5 font-mono",
								children: [
									Math.min(offer.current_level, offer.total_levels),
									" / ",
									offer.total_levels
								]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 space-y-2",
						children: LEVELS.slice(0, offer.total_levels).map((name, i) => {
							const record = (offer.approvals ?? []).find((a) => a.level === i + 1);
							const active = offer.status === "pending" && offer.current_level === i + 1;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: `flex items-center gap-3 rounded-lg border px-3 py-2 text-xs ${active ? "border-primary/40 bg-primary/8" : "border-border bg-surface-2/40"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-muted-foreground",
										children: i + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1",
										children: name
									}),
									record ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: record.decision === "approved" ? "success" : "danger",
										children: record.decision
									}) : active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "warning",
										children: "awaiting you"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "pending"
									})
								]
							}, name);
						})
					}),
					canWrite && offer.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex gap-2 border-t border-border pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => decide.mutate({
								offer,
								decision: "approved"
							}),
							disabled: decide.isPending,
							className: "focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-success/15 px-3 py-2.5 text-xs font-semibold text-success hover:bg-success/25 disabled:opacity-60",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-4" }),
								"Approve level ",
								offer.current_level
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => decide.mutate({
								offer,
								decision: "rejected"
							}),
							disabled: decide.isPending,
							className: "focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-destructive/12 px-3 py-2.5 text-xs font-semibold text-destructive hover:bg-destructive/20 disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleSlash, { className: "size-4" }), "Reject"]
						})]
					}) : null,
					canWrite && offer.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => sendDraft.mutate(offer),
						disabled: sendDraft.isPending,
						className: "focus-ring mt-4 w-full rounded-xl border border-border px-3 py-2.5 text-xs font-medium hover:border-primary/40 disabled:opacity-60",
						children: "Draft the offer email"
					}) : null
				]
			}, offer.id))
		}),
		creating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateOffer, {
			apps: data?.apps ?? [],
			onClose: () => setCreating(false),
			onDone: () => {
				setCreating(false);
				qc.invalidateQueries({ queryKey: ["offers"] });
			}
		}) : null
	] });
}
function CreateOffer({ apps, onClose, onDone }) {
	const [applicationId, setApplicationId] = (0, import_react.useState)(apps[0]?.id ?? "");
	const [salary, setSalary] = (0, import_react.useState)("");
	const [currency, setCurrency] = (0, import_react.useState)("USD");
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [equity, setEquity] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const app = apps.find((a) => a.id === applicationId);
	const save = useMutation({
		mutationFn: async () => {
			if (!applicationId) throw new Error("Pick a candidate.");
			const { data: userRes } = await supabase.auth.getUser();
			const { data: offer, error } = await supabase.from("offers").insert({
				application_id: applicationId,
				salary: salary ? Number(salary) : null,
				currency,
				start_date: startDate || null,
				equity: equity.trim() || null,
				notes: notes.trim() || null,
				total_levels: LEVELS.length,
				created_by: userRes.user?.id ?? null
			}).select("id").single();
			if (error) throw new Error(error.message);
			await recordAudit({
				action: "offer.create",
				entity_type: "offer",
				entity_id: offer.id,
				job_id: app?.job?.id ?? null,
				summary: `Raised an offer for ${app?.candidate?.full_name} — ${LEVELS.length} approval levels required.`
			});
		},
		onSuccess: () => {
			toast.success("Offer raised — approval chain started");
			onDone();
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rise-in w-full max-w-lg rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Raise an offer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "focus-ring rounded-md p-2",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "offer-cand",
								className: "mb-1.5 block text-xs font-medium text-muted-foreground",
								children: "Candidate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "offer-cand",
								value: applicationId,
								onChange: (e) => setApplicationId(e.target.value),
								className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none",
								children: apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: a.id,
									children: [
										a.candidate?.full_name,
										" — ",
										a.job?.title
									]
								}, a.id))
							}),
							app?.job?.salary_min ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 text-[11px] text-muted-foreground",
								children: [
									"Band for this role: ",
									app.job.salary_min?.toLocaleString(),
									" – ",
									app.job.salary_max?.toLocaleString()
								]
							}) : null
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Base salary",
									type: "number",
									value: salary,
									onChange: setSalary
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Currency",
									value: currency,
									onChange: setCurrency
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Start date",
									type: "date",
									value: startDate,
									onChange: setStartDate
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Equity",
									value: equity,
									onChange: setEquity,
									placeholder: "0.15%"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "offer-notes",
							className: "mb-1.5 block text-xs font-medium text-muted-foreground",
							children: "Notes for approvers"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "offer-notes",
							rows: 3,
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							className: "focus-ring w-full resize-y rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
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
						children: [save.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "size-4" }), "Start approval chain"]
					})]
				})
			]
		})
	});
}
function Field({ label, value, onChange, type = "text", placeholder }) {
	const id = `offer-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		htmlFor: id,
		className: "mb-1.5 block text-xs font-medium text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		id,
		type,
		value,
		placeholder,
		onChange: (e) => onChange(e.target.value),
		className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary/50"
	})] });
}
//#endregion
export { OffersPage as component };
