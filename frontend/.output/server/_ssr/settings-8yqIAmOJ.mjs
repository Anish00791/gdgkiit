import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { n as recordAudit, t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { n as useAuth, t as ROLE_LABEL } from "./use-auth-jlAZb80l.mjs";
import { i as stringType, r as objectType } from "../_libs/zod.mjs";
import { C as ShieldAlert, S as ShieldCheck, W as Mail, l as UserPlus, o as Users, q as LoaderCircle, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-8yqIAmOJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLES = [
	"admin",
	"recruiter",
	"hiring_manager",
	"viewer"
];
function SettingsPage() {
	const qc = useQueryClient();
	const { isAdmin, roles, user, profile } = useAuth();
	const [inviteOpen, setInviteOpen] = (0, import_react.useState)(false);
	const [email, setEmail] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("recruiter");
	const [note, setNote] = (0, import_react.useState)("");
	const [probes, setProbes] = (0, import_react.useState)(null);
	const [probing, setProbing] = (0, import_react.useState)(false);
	const { data, isLoading } = useQuery({
		queryKey: ["team"],
		queryFn: async () => {
			const [people, roleRows, invites] = await Promise.all([
				supabase.from("profiles").select("*").order("created_at", { ascending: true }),
				supabase.from("user_roles").select("*"),
				supabase.from("invitations").select("*").order("created_at", { ascending: false })
			]);
			if (people.error) throw new Error(people.error.message);
			if (roleRows.error) throw new Error(roleRows.error.message);
			if (invites.error) throw new Error(invites.error.message);
			return {
				people: people.data ?? [],
				roleRows: roleRows.data ?? [],
				invites: invites.data ?? []
			};
		}
	});
	const invite = useMutation({
		mutationFn: async () => {
			const parsed = objectType({ email: stringType().trim().email("Enter a valid email address") }).safeParse({ email });
			if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid email");
			const { data: userRes } = await supabase.auth.getUser();
			const { data: row, error } = await supabase.from("invitations").insert({
				email: parsed.data.email.toLowerCase(),
				role,
				note: note.trim() || null,
				invited_by: userRes.user?.id ?? null
			}).select().single();
			if (error) throw new Error(error.code === "23505" ? "There is already a pending invitation for that address." : error.message);
			await recordAudit({
				action: "team.invite",
				entity_type: "invitation",
				entity_id: row.id,
				summary: `Invited ${row.email} as ${ROLE_LABEL[row.role]}.`,
				details: { role: row.role }
			});
		},
		onSuccess: () => {
			toast.success("Invitation created — the role applies automatically when they sign up.");
			setInviteOpen(false);
			setEmail("");
			setNote("");
			qc.invalidateQueries({ queryKey: ["team"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const revoke = useMutation({
		mutationFn: async (inv) => {
			const { error } = await supabase.from("invitations").update({ status: "revoked" }).eq("id", inv.id);
			if (error) throw new Error(error.message);
			await recordAudit({
				action: "team.invite_revoked",
				entity_type: "invitation",
				entity_id: inv.id,
				summary: `Revoked the pending invitation for ${inv.email}.`
			});
		},
		onSuccess: () => {
			toast.success("Invitation revoked");
			qc.invalidateQueries({ queryKey: ["team"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const setRoleFor = useMutation({
		mutationFn: async ({ person, next }) => {
			const del = await supabase.from("user_roles").delete().eq("user_id", person.id);
			if (del.error) throw new Error(del.error.message);
			const ins = await supabase.from("user_roles").insert({
				user_id: person.id,
				role: next
			});
			if (ins.error) throw new Error(ins.error.message);
			await recordAudit({
				action: "team.role_change",
				entity_type: "user",
				entity_id: person.id,
				summary: `Changed ${person.full_name ?? person.email}'s role to ${ROLE_LABEL[next]}.`,
				details: { role: next }
			});
		},
		onSuccess: () => {
			toast.success("Role updated — RLS applies immediately on their next request.");
			qc.invalidateQueries({ queryKey: ["team"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const runProbes = async () => {
		setProbing(true);
		const results = [];
		const denied = (err) => !!err && (err.code === "42501" || /row-level security|permission denied/i.test(err.message ?? ""));
		{
			const { error } = await supabase.from("candidates").select("id").limit(1);
			results.push({
				name: "Read talent pool",
				expectation: "Every signed-in teammate can read",
				status: error ? "fail" : "pass",
				detail: error ? error.message : "Select succeeded under your session."
			});
		}
		{
			const { data: row, error } = await supabase.from("jobs").insert({
				title: "RLS permission probe",
				description: "temporary permission check",
				status: "closed"
			}).select("id").maybeSingle();
			if (row?.id) await supabase.from("jobs").delete().eq("id", row.id);
			const allowed = !error && !!row;
			const canWriteExpected = roles.some((r) => r === "admin" || r === "recruiter" || r === "hiring_manager");
			results.push({
				name: "Create job posts",
				expectation: canWriteExpected ? "Allowed for your role" : "Blocked for your role",
				status: allowed === canWriteExpected ? "pass" : "fail",
				detail: allowed ? "Insert succeeded and the probe row was removed." : `Insert blocked${error ? `: ${error.message}` : ""}.`
			});
		}
		{
			const myRole = roles[0] ?? "viewer";
			const { error } = await supabase.from("user_roles").insert({
				user_id: user?.id ?? "",
				role: myRole
			});
			const blocked = denied(error);
			results.push({
				name: "Assign user roles",
				expectation: isAdmin ? "Only administrators may write roles" : "Blocked for your role",
				status: isAdmin ? blocked ? "fail" : "pass" : blocked ? "pass" : "fail",
				detail: blocked ? "Row-level security rejected the write." : "Write reached the table (duplicate role rows are rejected by a uniqueness rule)."
			});
		}
		{
			const { data: rows, error } = await supabase.from("profiles").update({ title: "rls-probe" }).neq("id", user?.id ?? "").select("id");
			results.push({
				name: "Edit another teammate's profile",
				expectation: "Always blocked",
				status: (rows?.length ?? 0) === 0 ? "pass" : "fail",
				detail: error ? `Rejected: ${error.message}` : (rows?.length ?? 0) === 0 ? "No rows were writable — profiles are owner-scoped." : `${rows?.length} rows were modified — policy is too permissive.`
			});
		}
		{
			const { data: rows, error } = await supabase.from("audit_events").delete().not("id", "is", null).select("id");
			results.push({
				name: "Delete audit events",
				expectation: "Always blocked (append-only)",
				status: (rows?.length ?? 0) === 0 ? "pass" : "fail",
				detail: error ? `Rejected: ${error.message}` : "No audit rows are deletable."
			});
		}
		setProbes(results);
		setProbing(false);
		await recordAudit({
			action: "security.rls_verified",
			entity_type: "workspace",
			summary: `Ran an end-to-end access verification — ${results.filter((r) => r.status === "pass").length}/${results.length} checks passed.`,
			details: { results }
		});
	};
	const roleOf = (id) => (data?.roleRows ?? []).find((r) => r.user_id === id)?.role ?? "viewer";
	const pending = (data?.invites ?? []).filter((i) => i.status === "pending");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Administration",
			title: "Team & permissions",
			description: "Invite teammates, assign the role that governs what they can change, and prove the access rules hold with a live end-to-end permission check.",
			actions: isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setInviteOpen(true),
				className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5",
				style: {
					backgroundImage: "var(--gradient-primary)",
					color: "var(--primary-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4" }), "Invite teammate"]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: "neutral",
				children: "Administrator access required to manage the team"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel mb-6 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm font-semibold",
				children: "Your account"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: [
					profile?.full_name ?? user?.email,
					" · ",
					roles.map((r) => ROLE_LABEL[r]).join(", ") || "No role assigned"
				]
			})]
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 5,
			label: "Loading team…"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel mb-6 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline flex items-center gap-2 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-sm font-semibold",
					children: [
						"Workspace members (",
						data?.people.length ?? 0,
						")"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: (data?.people ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-4 px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-sm font-medium",
							children: [
								p.full_name ?? p.email,
								" ",
								p.id === user?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "(you)"
								}) : null
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted-foreground",
							children: p.email
						})]
					}), isAdmin && p.id !== user?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: roleOf(p.id),
						"aria-label": `Role for ${p.email}`,
						onChange: (e) => setRoleFor.mutate({
							person: p,
							next: e.target.value
						}),
						className: "focus-ring rounded-lg border border-input bg-background/60 px-3 py-2 text-xs outline-none",
						children: ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: r,
							children: ROLE_LABEL[r]
						}, r))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: roleOf(p.id) === "admin" ? "accent" : "neutral",
						children: ROLE_LABEL[roleOf(p.id)]
					})]
				}, p.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel mb-6 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline flex items-center gap-2 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-sm font-semibold",
					children: [
						"Pending invitations (",
						pending.length,
						")"
					]
				})]
			}), pending.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-6 text-sm text-muted-foreground",
				children: "No pending invitations. Invited addresses receive their role automatically the first time they sign up."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: pending.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-4 px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: i.email
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: i.note || "No note"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "warning",
							children: ROLE_LABEL[i.role]
						}),
						isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => revoke.mutate(i),
							className: "focus-ring rounded-lg border border-border px-3 py-2 text-xs hover:border-destructive/50 hover:text-destructive",
							children: "Revoke"
						}) : null
					]
				}, i.id))
			})]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline flex flex-wrap items-center gap-3 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-success" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-sm font-semibold",
						children: "Access verification"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: runProbes,
						disabled: probing,
						className: "focus-ring ml-auto inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs font-medium hover:bg-surface-2 disabled:opacity-60",
						children: [probing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5" }), "Run end-to-end check"]
					})
				]
			}), probes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: probes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-start gap-3 px-5 py-4",
					children: [
						p.status === "pass" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mt-0.5 size-4 shrink-0 text-destructive" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: p.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									p.expectation,
									" · ",
									p.detail
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: p.status === "pass" ? "success" : "danger",
							children: humanise(p.status)
						})
					]
				}, p.name))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-6 text-sm text-muted-foreground",
				children: "Runs live requests against the database as your own session — reads, privileged writes, cross-user edits and audit immutability — and records the outcome in the audit trail."
			})]
		}),
		inviteOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel rise-in w-full max-w-md rounded-2xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Invite a teammate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "The role is granted automatically when they create their account with this address."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setInviteOpen(false),
							className: "focus-ring rounded-md p-2",
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "inv-email",
						className: "mb-1.5 mt-6 block text-xs font-medium text-muted-foreground",
						children: "Work email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "inv-email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "jordan@company.com",
						className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "inv-role",
						className: "mb-1.5 mt-4 block text-xs font-medium text-muted-foreground",
						children: "Role"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "inv-role",
						value: role,
						onChange: (e) => setRole(e.target.value),
						className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none",
						children: ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: r,
							children: ROLE_LABEL[r]
						}, r))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "inv-note",
						className: "mb-1.5 mt-4 block text-xs font-medium text-muted-foreground",
						children: "Note (optional)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "inv-note",
						value: note,
						onChange: (e) => setNote(e.target.value),
						placeholder: "Covering the platform team reqs",
						className: "focus-ring w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setInviteOpen(false),
							className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => invite.mutate(),
							disabled: invite.isPending,
							className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60",
							style: {
								backgroundImage: "var(--gradient-primary)",
								color: "var(--primary-foreground)"
							},
							children: [invite.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Send invitation"]
						})]
					})
				]
			})
		}) : null
	] });
}
//#endregion
export { SettingsPage as component };
