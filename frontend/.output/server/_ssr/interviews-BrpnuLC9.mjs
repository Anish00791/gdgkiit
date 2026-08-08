import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Pill, i as PageHeader, r as LoadingPanel, t as EmptyState, u as humanise } from "./ui-kit-8AXO-XKI.mjs";
import { n as generateQuestions, o as summarizeFeedback } from "./agents.functions-DrAD3VOn.mjs";
import { n as recordAudit, t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { n as useAuth } from "./use-auth-jlAZb80l.mjs";
import { V as MessageSquareQuote, a as Video, q as LoaderCircle, t as X, vt as CalendarPlus, y as Sparkles, yt as CalendarClock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/interviews-BrpnuLC9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InterviewsPage() {
	const qc = useQueryClient();
	const { canWrite } = useAuth();
	const [scheduling, setScheduling] = (0, import_react.useState)(false);
	const [detail, setDetail] = (0, import_react.useState)(null);
	const { data, isLoading } = useQuery({
		queryKey: ["interviews"],
		queryFn: async () => {
			const [ivs, apps] = await Promise.all([supabase.from("interviews").select("*, application:applications(id, stage, job:jobs(id,title,interview_rounds), candidate:candidates(full_name,email))").order("scheduled_at", {
				ascending: true,
				nullsFirst: false
			}), supabase.from("applications").select("id, stage, status, job:jobs(id,title,interview_rounds), candidate:candidates(full_name)").in("stage", [
				"shortlisted",
				"interviewing",
				"offer"
			]).eq("status", "approved")]);
			if (ivs.error) throw new Error(ivs.error.message);
			if (apps.error) throw new Error(apps.error.message);
			return {
				interviews: ivs.data ?? [],
				apps: apps.data ?? []
			};
		}
	});
	const upcoming = (data?.interviews ?? []).filter((i) => i.status === "scheduled");
	const past = (data?.interviews ?? []).filter((i) => i.status !== "scheduled");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Loop",
			title: "Interview scheduler",
			description: "Rounds are created only for candidates a human has shortlisted. Each round gets a question guide generated from the job description and that specific resume.",
			actions: canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setScheduling(true),
				disabled: !(data?.apps ?? []).length,
				className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-50",
				style: {
					backgroundImage: "var(--gradient-primary)",
					color: "var(--primary-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { className: "size-4" }), "Schedule round"]
			}) : null
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
			rows: 5,
			label: "Loading interviews…"
		}) : (data?.interviews ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-6" }),
			title: "No interviews scheduled",
			description: (data?.apps ?? []).length ? "Schedule a round for one of your shortlisted candidates to generate a tailored question guide." : "Approve a candidate in a job pipeline first — only shortlisted candidates can be scheduled."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Upcoming",
				rows: upcoming,
				onOpen: setDetail
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Completed",
				rows: past,
				onOpen: setDetail
			})]
		}),
		scheduling ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScheduleDialog, {
			apps: data?.apps ?? [],
			existing: data?.interviews ?? [],
			onClose: () => setScheduling(false),
			onDone: () => {
				setScheduling(false);
				qc.invalidateQueries({ queryKey: ["interviews"] });
				qc.invalidateQueries({ queryKey: ["dashboard"] });
			}
		}) : null,
		detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InterviewDrawer, {
			interview: detail,
			canWrite,
			onClose: () => setDetail(null),
			onChanged: (next) => {
				setDetail(next);
				qc.invalidateQueries({ queryKey: ["interviews"] });
			}
		}) : null
	] });
}
function Section({ title, rows, onOpen }) {
	if (!rows.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hairline px-5 py-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-sm font-semibold",
				children: [
					title,
					" (",
					rows.length,
					")"
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: rows.map((iv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center gap-4 px-5 py-4 hover:bg-surface-2/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid size-11 shrink-0 place-items-center rounded-xl bg-primary/12 font-mono text-sm text-primary",
						children: ["R", iv.round_number]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-semibold",
							children: iv.application?.candidate?.full_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-xs text-muted-foreground",
							children: [
								iv.round_name,
								" · ",
								iv.application?.job?.title,
								" · ",
								iv.duration_minutes,
								" min",
								iv.interviewer_name ? ` · ${iv.interviewer_name}` : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: iv.scheduled_at ? new Date(iv.scheduled_at).toLocaleString() : "Unscheduled"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: iv.status === "completed" ? "success" : iv.status === "cancelled" ? "danger" : "accent",
						children: humanise(iv.status)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onOpen(iv),
						className: "focus-ring rounded-lg bg-secondary px-3 py-2 text-xs font-medium hover:bg-surface-2",
						children: "Open"
					})
				]
			}, iv.id))
		})]
	});
}
function ScheduleDialog({ apps, existing, onClose, onDone }) {
	const [applicationId, setApplicationId] = (0, import_react.useState)(apps[0]?.id ?? "");
	const [roundName, setRoundName] = (0, import_react.useState)("Technical screen");
	const [when, setWhen] = (0, import_react.useState)("");
	const [duration, setDuration] = (0, import_react.useState)("45");
	const [interviewer, setInterviewer] = (0, import_react.useState)("");
	const [link, setLink] = (0, import_react.useState)("");
	const app = apps.find((a) => a.id === applicationId);
	const nextRound = Math.max(0, ...existing.filter((i) => i.application_id === applicationId).map((i) => i.round_number)) + 1;
	const save = useMutation({
		mutationFn: async () => {
			if (!applicationId) throw new Error("Pick a candidate.");
			if (!when) throw new Error("Pick a date and time.");
			const { data: userRes } = await supabase.auth.getUser();
			const { data: iv, error } = await supabase.from("interviews").insert({
				application_id: applicationId,
				round_number: nextRound,
				round_name: roundName.trim() || `Round ${nextRound}`,
				scheduled_at: new Date(when).toISOString(),
				duration_minutes: Number(duration) || 45,
				interviewer_name: interviewer.trim() || null,
				meeting_link: link.trim() || `https://meet.hireflow.app/${crypto.randomUUID().slice(0, 8)}`,
				created_by: userRes.user?.id ?? null
			}).select("id").single();
			if (error) throw new Error(error.message);
			await supabase.from("applications").update({ stage: "interviewing" }).eq("id", applicationId);
			await recordAudit({
				action: "interview.schedule",
				entity_type: "interview",
				entity_id: iv.id,
				job_id: app?.job?.id ?? null,
				summary: `Scheduled ${roundName} (round ${nextRound}) for ${app?.candidate?.full_name} on ${new Date(when).toLocaleString()}.`
			});
			try {
				await generateQuestions({ data: { interviewId: iv.id } });
			} catch (e) {
				console.error(e);
				toast.warning("Interview created, but question generation failed. You can retry from the round.");
			}
		},
		onSuccess: () => {
			toast.success("Round scheduled with a tailored question guide");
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
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Schedule interview round"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							"This will be round ",
							nextRound,
							" for the selected candidate."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "focus-ring rounded-md p-2",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "cand",
							className: "mb-1.5 block text-xs font-medium text-muted-foreground",
							children: "Candidate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "cand",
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
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Round name",
							value: roundName,
							onChange: setRoundName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Date & time",
								type: "datetime-local",
								value: when,
								onChange: setWhen
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Duration (minutes)",
								type: "number",
								value: duration,
								onChange: setDuration
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Interviewer",
							value: interviewer,
							onChange: setInterviewer,
							placeholder: "Optional"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Meeting link",
							value: link,
							onChange: setLink,
							placeholder: "Leave blank to auto-generate"
						})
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
						children: [save.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { className: "size-4" }), "Schedule & generate guide"]
					})]
				})
			]
		})
	});
}
function InterviewDrawer({ interview, canWrite, onClose, onChanged }) {
	const [notes, setNotes] = (0, import_react.useState)(interview.feedback_notes ?? "");
	const [rating, setRating] = (0, import_react.useState)(String(interview.feedback_rating ?? ""));
	const [working, setWorking] = (0, import_react.useState)(null);
	const questions = Array.isArray(interview.questions) ? interview.questions : [];
	const refresh = async () => {
		const { data } = await supabase.from("interviews").select("*, application:applications(id, stage, job:jobs(id,title), candidate:candidates(full_name,email))").eq("id", interview.id).maybeSingle();
		if (data) onChanged(data);
	};
	const regenerate = async () => {
		setWorking("questions");
		try {
			await generateQuestions({ data: { interviewId: interview.id } });
			await refresh();
			toast.success("Question guide regenerated");
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setWorking(null);
		}
	};
	const saveFeedback = async () => {
		setWorking("feedback");
		try {
			const { error } = await supabase.from("interviews").update({
				feedback_notes: notes,
				feedback_rating: rating ? Number(rating) : null
			}).eq("id", interview.id);
			if (error) throw new Error(error.message);
			await recordAudit({
				action: "interview.feedback",
				entity_type: "interview",
				entity_id: interview.id,
				job_id: interview.application?.job?.id ?? null,
				summary: `Recorded feedback for ${interview.round_name} — ${interview.application?.candidate?.full_name} (${rating || "no"} rating).`
			});
			await refresh();
			toast.success("Feedback saved");
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setWorking(null);
		}
	};
	const summarise = async () => {
		setWorking("summary");
		try {
			await summarizeFeedback({ data: { interviewId: interview.id } });
			await refresh();
			toast.success("Feedback summarised");
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setWorking(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex justify-end bg-background/70 backdrop-blur-sm",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "glass-panel h-full w-full max-w-xl overflow-y-auto rounded-l-2xl p-6",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-lg font-semibold",
							children: [
								"Round ",
								interview.round_number,
								" · ",
								interview.round_name
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								interview.application?.candidate?.full_name,
								" · ",
								interview.application?.job?.title
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								interview.scheduled_at ? new Date(interview.scheduled_at).toLocaleString() : "Unscheduled",
								" ·",
								" ",
								interview.duration_minutes,
								" min"
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "focus-ring rounded-md p-2",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				interview.meeting_link ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: interview.meeting_link,
					target: "_blank",
					rel: "noreferrer noopener",
					className: "focus-ring mt-4 inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-accent hover:border-accent/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "size-3.5" }), interview.meeting_link]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-2 font-display text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-primary" }), "Tailored question guide"]
						}), canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: regenerate,
							disabled: working === "questions",
							className: "focus-ring rounded-lg border border-border px-3 py-1.5 text-xs disabled:opacity-60",
							children: working === "questions" ? "Generating…" : "Regenerate"
						}) : null]
					}), questions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: "No questions generated yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-3 space-y-3",
						children: questions.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-xl border border-border bg-surface-2/50 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium",
									children: [
										i + 1,
										". ",
										q.question
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-[11px] uppercase tracking-wider text-accent",
									children: q.competency
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: ["Why this candidate: ", q.why]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: ["Strong signal: ", q.signal]
								})
							]
						}, i))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-2 font-display text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareQuote, { className: "size-4 text-accent" }), "Interviewer feedback"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							rows: 6,
							disabled: !canWrite,
							placeholder: "What did you observe? Evidence, examples, concerns…",
							className: "focus-ring mt-3 w-full resize-y rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary/50"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: rating,
								onChange: (e) => setRating(e.target.value),
								disabled: !canWrite,
								"aria-label": "Rating",
								className: "focus-ring rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "No rating"
								}), [
									1,
									2,
									3,
									4,
									5
								].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: n,
									children: [n, " / 5"]
								}, n))]
							}), canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: saveFeedback,
								disabled: working === "feedback",
								className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm disabled:opacity-60",
								children: "Save feedback"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: summarise,
								disabled: working === "summary",
								className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-60",
								style: {
									backgroundImage: "var(--gradient-primary)",
									color: "var(--primary-foreground)"
								},
								children: [working === "summary" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), "Summarise & complete"]
							})] }) : null]
						}),
						interview.feedback_summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-xl border border-border bg-surface-2/50 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-semibold uppercase tracking-wider text-primary",
								children: "Decision brief"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "mt-2 whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground",
								children: interview.feedback_summary
							})]
						}) : null
					]
				})
			]
		})
	});
}
function TextField({ label, value, onChange, type = "text", placeholder }) {
	const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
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
export { InterviewsPage as component };
