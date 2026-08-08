import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as Route$8 } from "./router-Bf-IeJqy.mjs";
import { a as Pill, c as ScoreRing, i as PageHeader, o as STAGE_TONE, r as LoadingPanel, s as STATUS_TONE, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { Et as ArrowLeft, I as Phone, U as MapPin, W as Mail, rt as Download, tt as FileText, ut as CircleSlash } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/candidates_._candidateId-CRkXgL0i.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CandidateDetail() {
	const { candidateId } = Route$8.useParams();
	const [tab, setTab] = (0, import_react.useState)("document");
	const { data, isLoading } = useQuery({
		queryKey: ["candidate", candidateId],
		queryFn: async () => {
			const [cand, apps] = await Promise.all([supabase.from("candidates").select("*").eq("id", candidateId).maybeSingle(), supabase.from("applications").select("*, job:jobs(id, title, department, required_skills, nice_to_have_skills)").eq("candidate_id", candidateId).order("match_score", {
				ascending: false,
				nullsFirst: false
			})]);
			if (cand.error) throw new Error(cand.error.message);
			if (apps.error) throw new Error(apps.error.message);
			let resumeUrl = null;
			if (cand.data?.resume_storage_path) resumeUrl = (await supabase.storage.from("resumes").createSignedUrl(cand.data.resume_storage_path, 1800)).data?.signedUrl ?? null;
			return {
				candidate: cand.data,
				apps: apps.data ?? [],
				resumeUrl
			};
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 6,
		label: "Loading candidate…"
	});
	if (!data?.candidate) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleSlash, { className: "size-6" }),
		title: "Candidate not found",
		description: "This profile may have been removed from the talent pool."
	});
	const c = data.candidate;
	const education = Array.isArray(c.education) ? c.education : [];
	const work = Array.isArray(c.work_history) ? c.work_history : [];
	const links = c.links && typeof c.links === "object" ? c.links : {};
	const isPdf = /\.pdf$/i.test(String(c.resume_file_name ?? ""));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/candidates",
			className: "focus-ring mb-4 inline-flex items-center gap-1.5 rounded text-xs text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), "Talent pool"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/twin/$candidateId",
			params: { candidateId },
			className: "focus-ring mb-4 ml-4 inline-flex items-center gap-1.5 rounded text-xs font-medium twin-gradient-text",
			children: "Open AI Digital Twin →"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: c.headline || "Candidate",
			title: c.full_name,
			description: `${c.years_experience ?? 0} years of experience · ${(c.skills ?? []).length} parsed skills · ingested from ${humanise(c.source ?? "upload")}${c.ocr_used ? " with OCR" : ""}.`,
			actions: data.resumeUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: data.resumeUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "focus-ring inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Download resume"]
			}) : null
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hairline flex flex-wrap items-center gap-2 px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-semibold",
							children: c.resume_file_name || "Resume"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "ml-auto flex gap-1",
							children: ["document", "text"].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setTab(t),
								className: `focus-ring rounded-lg px-3 py-1.5 text-xs font-medium ${tab === t ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`,
								children: t === "document" ? "Document" : "Extracted text"
							}, t))
						})
					]
				}), tab === "document" && data.resumeUrl && isPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: `Resume of ${c.full_name}`,
					src: data.resumeUrl,
					className: "h-[720px] w-full border-0 bg-surface-2"
				}) : tab === "document" && data.resumeUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-10 text-center text-sm text-muted-foreground",
					children: [
						"This file type cannot be previewed inline.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-primary underline",
							href: data.resumeUrl,
							target: "_blank",
							rel: "noreferrer",
							children: "Open the original document"
						}),
						", or switch to the extracted text."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "max-h-[720px] overflow-auto whitespace-pre-wrap px-5 py-4 font-mono text-xs leading-relaxed text-muted-foreground",
					children: c.resume_text || "No text was extracted from this resume."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-semibold",
							children: "Extracted profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 space-y-2.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-3.5" }),
									label: "Email",
									value: c.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }),
									label: "Phone",
									value: c.phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
									label: "Location",
									value: c.location
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground",
							children: "Skills"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex flex-wrap gap-1",
							children: (c.skills ?? []).length ? (c.skills ?? []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-secondary px-1.5 py-0.5 text-[11px]",
								children: s
							}, s)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "No skills parsed."
							})
						}),
						Object.keys(links).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground",
							children: "Links"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1 text-xs",
							children: Object.entries(links).filter(([, v]) => !!v).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "truncate",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [humanise(k), ": "]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: String(v),
									target: "_blank",
									rel: "noreferrer",
									className: "text-primary underline",
									children: String(v)
								})]
							}, k))
						})] }) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-semibold",
							children: "Experience"
						}),
						work.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-3",
							children: work.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-lg border border-border bg-surface-2/50 p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: w.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											w.company,
											" · ",
											w.period
										]
									}),
									w.highlights ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-xs leading-relaxed",
										children: w.highlights
									}) : null
								]
							}, i))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: "No structured work history parsed."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 font-display text-sm font-semibold",
							children: "Education"
						}),
						education.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2",
							children: education.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: e.degree
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [
										" ",
										"— ",
										e.institution,
										" ",
										e.year ? `(${e.year})` : ""
									]
								})]
							}, i))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: "No education parsed."
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mb-3 font-display text-lg font-semibold",
				children: [
					"Scoring across ",
					data.apps.length,
					" application(s)"
				]
			}), data.apps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleSlash, { className: "size-6" }),
				title: "Not attached to a role yet",
				description: "Upload this resume from a job pipeline to generate an explainable score."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: data.apps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePanel, { app }, app.id))
			})]
		})
	] });
}
function Field({ icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "sr-only",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "truncate text-sm",
				children: value || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: "Not provided"
				})
			})
		]
	});
}
function ScorePanel({ app }) {
	const breakdown = app.score_breakdown ?? {};
	const components = breakdown.components ?? [];
	const missing = app.missing_skills ?? [];
	const matched = app.matched_skills ?? [];
	const required = app.job?.required_skills ?? [];
	const coverage = required.length ? Math.round(matched.length / required.length * 100) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "panel p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
						score: app.match_score,
						size: 64
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/jobs/$jobId",
							params: { jobId: app.job?.id },
							className: "focus-ring font-display text-base font-semibold hover:text-primary",
							children: app.job?.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								app.job?.department || "—",
								" · scored",
								" ",
								app.screened_at ? new Date(app.screened_at).toLocaleString() : "not yet",
								app.job_version ? ` · against job description v${app.job_version}` : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: STAGE_TONE[app.stage] ?? "neutral",
						children: humanise(app.stage)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: STATUS_TONE[app.status] ?? "neutral",
						children: humanise(app.status)
					})
				]
			}),
			app.ai_summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm leading-relaxed",
				children: app.ai_summary
			}) : null,
			components.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 space-y-3",
				children: components.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: c.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-muted-foreground",
							children: [
								c.score,
								"/100 · weight ",
								Math.round(c.weight * 100),
								"%"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full",
							style: {
								width: `${Math.max(2, Math.min(100, c.score))}%`,
								backgroundImage: "var(--gradient-primary)"
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
						children: c.rationale
					})
				] }, c.key))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs text-muted-foreground",
				children: "This application has not been screened yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
					children: ["Matched requirements ", coverage != null ? `(${coverage}% coverage)` : ""]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-1",
					children: matched.length ? matched.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-success/12 px-2 py-0.5 text-[11px] text-success",
						children: s
					}, s)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "None evidenced."
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
						children: "Missing requirements"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-1",
						children: missing.length ? missing.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded border border-destructive/40 bg-destructive/12 px-2 py-0.5 text-[11px] font-medium text-destructive",
							children: s
						}, s)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-success",
							children: "Every required skill is evidenced."
						})
					}),
					missing.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[11px] text-muted-foreground",
						children: "These required skills were not found in the resume text or parsed skills — probe them in the interview before discounting the candidate."
					}) : null
				] })]
			}),
			breakdown.strengths?.length || breakdown.risks?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1 text-xs",
					children: (breakdown.strengths ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-success",
						children: ["+ ", s]
					}, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1 text-xs",
					children: (breakdown.risks ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-warning",
						children: ["! ", s]
					}, i))
				})]
			}) : null,
			breakdown.method ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 border-t border-border pt-3 text-[11px] text-muted-foreground",
				children: ["Method: ", breakdown.method]
			}) : null
		]
	});
}
//#endregion
export { CandidateDetail as component };
