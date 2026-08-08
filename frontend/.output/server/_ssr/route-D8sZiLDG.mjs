import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { d as useRouterState, m as Outlet, v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as Pill } from "./ui-kit-8AXO-XKI.mjs";
import { n as useAuth, t as ROLE_LABEL } from "./use-auth-jlAZb80l.mjs";
import { D as ScrollText, G as LogOut, H as Menu, J as LayoutDashboard, S as ShieldCheck, W as Mail, Z as Gavel, a as Video, bt as Briefcase, gt as ChartColumn, k as Scale, nt as FileSearch, o as Users, t as X, tt as FileText, w as Settings, xt as BrainCircuit, y as Sparkles, yt as CalendarClock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-D8sZiLDG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/copilot",
		label: "RecruitGPT",
		icon: Sparkles
	},
	{
		to: "/dashboard",
		label: "Overview",
		icon: LayoutDashboard
	},
	{
		to: "/jobs",
		label: "Job posts",
		icon: Briefcase
	},
	{
		to: "/candidates",
		label: "Talent pool",
		icon: Users
	},
	{
		to: "/twin",
		label: "Digital Twin",
		icon: BrainCircuit
	},
	{
		to: "/debate",
		label: "AI Debate",
		icon: Scale
	},
	{
		to: "/simulator",
		label: "Interview Simulator",
		icon: Video
	},
	{
		to: "/interviews",
		label: "Interviews",
		icon: CalendarClock
	},
	{
		to: "/offers",
		label: "Offers",
		icon: Gavel
	},
	{
		to: "/emails",
		label: "Emails",
		icon: Mail
	},
	{
		to: "/templates",
		label: "Templates",
		icon: FileText
	},
	{
		to: "/analytics",
		label: "Analytics",
		icon: ChartColumn
	},
	{
		to: "/audit",
		label: "Audit trail",
		icon: ScrollText
	},
	{
		to: "/settings",
		label: "Team & access",
		icon: Settings
	}
];
function AppShell({ children }) {
	const { profile, roles, user } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const signOut = async () => {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/auth",
			replace: true
		});
	};
	const initials = (profile?.full_name ?? user?.email ?? "?").split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
	const nav = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "flex flex-1 flex-col gap-1 px-3",
		"aria-label": "Main",
		children: NAV.map((item) => {
			const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				onClick: () => setOpen(false),
				className: cn("focus-ring group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: cn("size-4 shrink-0 transition-colors", active ? "text-primary" : "text-muted-foreground") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: item.label
					}),
					active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-auto size-1.5 rounded-full bg-primary" }) : null
				]
			}, item.to);
		})
	});
	const brand = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3 px-5 py-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-9 place-items-center rounded-xl text-sm font-bold",
			style: {
				backgroundImage: "var(--gradient-primary)",
				color: "var(--primary-foreground)"
			},
			children: "HF"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm font-semibold tracking-tight",
				children: "HireFlow AI"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground",
				children: "Agentic ATS"
			})]
		})]
	});
	const footer = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-t border-sidebar-border p-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 rounded-lg px-2 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold",
					children: initials || "?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-sm font-medium",
						children: profile?.full_name ?? user?.email
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-[11px] text-muted-foreground",
						children: roles.length ? roles.map((r) => ROLE_LABEL[r]).join(", ") : "No role assigned"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: signOut,
					"aria-label": "Sign out",
					className: "focus-ring rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/12 hover:text-destructive",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" })
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none fixed inset-0 -z-10 aurora-bg opacity-70",
				style: { maskImage: "linear-gradient(to bottom, black, transparent 70%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl lg:flex",
				children: [
					brand,
					nav,
					footer
				]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-background/80 backdrop-blur-sm",
					onClick: () => setOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "absolute inset-y-0 left-0 flex w-72 flex-col border-r border-sidebar-border bg-sidebar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [brand, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOpen(false),
								className: "focus-ring mr-4 rounded-md p-2",
								"aria-label": "Close menu",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						nav,
						footer
					]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:pl-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl sm:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "focus-ring rounded-md p-2 lg:hidden",
							onClick: () => setOpen(true),
							"aria-label": "Open menu",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/candidates",
							className: "focus-ring hidden items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { className: "size-3.5" }), "Semantic candidate search"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "ml-auto flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: "success",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3" }), "Human-in-the-loop"]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-8",
					children
				})]
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
//#endregion
export { SplitComponent as component };
