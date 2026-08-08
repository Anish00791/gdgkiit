import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { a as SCENARIO_FIELDS, i as GRAPH_NODES, n as COUNCIL, o as SUGGESTED_QUESTIONS, s as VERDICT_LABEL, t as AGENT_BY_KEY } from "./debate-BCItYeLq.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { l as Route$7 } from "./router-Bf-IeJqy.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as Pill, n as InlineAlert, r as LoadingPanel, t as EmptyState } from "./ui-kit-8AXO-XKI.mjs";
import { t as errorMessage } from "./audit-D-IvHi2z.mjs";
import { B as MessageSquareText, Et as ArrowLeft, P as Play, T as Send, Z as Gavel, h as ThumbsDown, ht as Check, m as ThumbsUp, q as LoaderCircle, rt as Download, t as X, xt as BrainCircuit, y as Sparkles } from "../_libs/lucide-react.mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { a as DebateBubble, c as VerdictBadge, d as askDebate, i as CouncilSeat, l as VoteDistribution, m as recordDebateDecision, n as ConflictCard, o as EvidenceList, p as listCandidateDebates, r as ConsensusGauge, s as ReasoningGraphView, t as AgentAvatar, u as WorkflowTimeline } from "./debate.functions-BCcuourI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/debate_._candidateId-DJ6VvknW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EMPTY = {
	running: false,
	activeNode: null,
	doneNodes: /* @__PURE__ */ new Set(),
	opinions: [],
	rounds: [],
	conflicts: [],
	votes: [],
	consensus: 0,
	final: null,
	graph: null,
	timeline: [],
	debateId: null,
	error: null
};
function Boardroom() {
	const { candidateId } = Route$7.useParams();
	const search = Route$7.useSearch();
	const queryClient = useQueryClient();
	const loadFn = useServerFn(listCandidateDebates);
	const decideFn = useServerFn(recordDebateDecision);
	const askFn = useServerFn(askDebate);
	const { data, isLoading } = useQuery({
		queryKey: ["debate-candidate", candidateId],
		queryFn: () => loadFn({ data: { candidateId } })
	});
	const [live, setLive] = (0, import_react.useState)(EMPTY);
	const [selectedAgent, setSelectedAgent] = (0, import_react.useState)(null);
	const [jobId, setJobId] = (0, import_react.useState)("");
	const [viewDebateId, setViewDebateId] = (0, import_react.useState)(search.debate ?? null);
	const [scenario, setScenario] = (0, import_react.useState)({});
	const [whatIf, setWhatIf] = (0, import_react.useState)(false);
	const [comment, setComment] = (0, import_react.useState)("");
	const [question, setQuestion] = (0, import_react.useState)("");
	const abortRef = (0, import_react.useRef)(null);
	const applications = data?.applications ?? [];
	(0, import_react.useEffect)(() => {
		if (!jobId && applications.length) setJobId(applications[0].job_id ?? "");
	}, [applications, jobId]);
	const debates = data?.debates ?? [];
	const stored = (0, import_react.useMemo)(() => debates.find((d) => d.id === (viewDebateId ?? live.debateId)) ?? debates.find((d) => !d.is_simulation) ?? null, [
		debates,
		viewDebateId,
		live.debateId
	]);
	const showing = live.running || live.final ? "live" : stored ? "stored" : "none";
	const opinions = showing === "live" ? live.opinions : stored?.opinions ?? [];
	const rounds = showing === "live" ? live.rounds : stored?.rounds ?? [];
	const conflicts = showing === "live" ? live.conflicts : stored?.conflicts ?? [];
	const votes = showing === "live" ? live.votes : stored?.votes ?? [];
	const final = showing === "live" ? live.final : stored?.final ?? null;
	const consensus = showing === "live" ? live.consensus : Number(stored?.consensus ?? 0);
	const graph = showing === "live" ? live.graph : stored?.graph ?? null;
	const timeline = showing === "live" ? live.timeline : stored?.timeline ?? [];
	const activeDebateId = live.debateId ?? stored?.id ?? null;
	const { data: messages } = useQuery({
		queryKey: ["debate-messages", activeDebateId],
		enabled: Boolean(activeDebateId),
		queryFn: async () => {
			const { data: rows, error } = await supabase.from("debate_messages").select("*").eq("debate_id", activeDebateId).order("created_at", { ascending: true });
			if (error) throw new Error(error.message);
			return rows ?? [];
		}
	});
	const runCouncil = (0, import_react.useCallback)(async (simulate) => {
		abortRef.current?.abort();
		const controller = new AbortController();
		abortRef.current = controller;
		setSelectedAgent(null);
		setViewDebateId(null);
		setLive({
			...EMPTY,
			running: true,
			doneNodes: /* @__PURE__ */ new Set()
		});
		try {
			const { data: sessionData } = await supabase.auth.getSession();
			const token = sessionData.session?.access_token;
			if (!token) throw new Error("Your session expired. Please sign in again.");
			const res = await fetch("/api/debate", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					candidateId,
					jobId: jobId || null,
					simulation: simulate,
					scenario: simulate ? scenario : {},
					parentDebateId: simulate ? stored?.id ?? null : null
				}),
				signal: controller.signal
			});
			if (!res.ok || !res.body) throw new Error(await res.text().catch(() => "The council is unavailable."));
			const reader = res.body.getReader();
			const decoder = new TextDecoder();
			let buffer = "";
			while (true) {
				const { value, done } = await reader.read();
				if (done) break;
				buffer += decoder.decode(value, { stream: true });
				const parts = buffer.split("\n\n");
				buffer = parts.pop() ?? "";
				for (const part of parts) {
					const line = part.trim();
					if (!line.startsWith("data:")) continue;
					let event;
					try {
						event = JSON.parse(line.slice(5).trim());
					} catch {
						continue;
					}
					setLive((prev) => {
						const next = {
							...prev,
							doneNodes: new Set(prev.doneNodes)
						};
						switch (event.type) {
							case "node":
								if (event.phase === "start") next.activeNode = event.node;
								else {
									next.doneNodes.add(event.node);
									if (next.activeNode === event.node) next.activeNode = null;
									next.timeline = [...next.timeline, {
										node: event.node,
										label: event.label,
										agent: event.agent ?? null,
										ms: event.ms ?? 0,
										summary: event.summary ?? ""
									}];
								}
								break;
							case "opinion":
								next.opinions = [...next.opinions, event.opinion];
								break;
							case "turn":
								next.rounds = [...next.rounds, event.turn];
								break;
							case "conflicts":
								next.conflicts = event.conflicts ?? [];
								break;
							case "votes":
								next.votes = event.votes ?? [];
								next.consensus = event.consensus ?? 0;
								break;
							case "final":
								next.final = event.final ?? null;
								next.consensus = event.consensus ?? next.consensus;
								break;
							case "saved":
								next.debateId = event.debate?.id ?? null;
								next.graph = event.debate?.graph ?? null;
								next.running = false;
								next.activeNode = null;
								break;
							case "error":
								next.error = event.message;
								next.running = false;
								next.activeNode = null;
						}
						return next;
					});
				}
			}
			setLive((p) => ({
				...p,
				running: false,
				activeNode: null
			}));
			await queryClient.invalidateQueries({ queryKey: ["debate-candidate", candidateId] });
			await queryClient.invalidateQueries({ queryKey: ["council-analytics"] });
			toast.success(simulate ? "Simulated council session complete" : "The council reached a recommendation");
		} catch (e) {
			if (e?.name === "AbortError") return;
			const message = errorMessage(e, "The council failed to convene.");
			setLive((p) => ({
				...p,
				running: false,
				activeNode: null,
				error: message
			}));
			toast.error(message);
		}
	}, [
		candidateId,
		jobId,
		queryClient,
		scenario,
		stored?.id
	]);
	(0, import_react.useEffect)(() => () => abortRef.current?.abort(), []);
	const decision = useMutation({
		mutationFn: (input) => decideFn({ data: {
			debateId: activeDebateId,
			decision: input.decision,
			...comment ? { comment } : {},
			...input.overrideTo ? { overrideTo: input.overrideTo } : {}
		} }),
		onSuccess: async () => {
			setComment("");
			toast.success("Decision recorded in the audit trail");
			await queryClient.invalidateQueries({ queryKey: ["debate-candidate", candidateId] });
			await queryClient.invalidateQueries({ queryKey: ["council-analytics"] });
		},
		onError: (e) => toast.error(errorMessage(e, "Could not record the decision."))
	});
	const ask = useMutation({
		mutationFn: (q) => askFn({ data: {
			debateId: activeDebateId,
			question: q
		} }),
		onSuccess: async () => {
			setQuestion("");
			await queryClient.invalidateQueries({ queryKey: ["debate-messages", activeDebateId] });
		},
		onError: (e) => toast.error(errorMessage(e, "Could not answer that."))
	});
	const exportSession = () => {
		if (!stored && !live.final) return;
		const blob = new Blob([JSON.stringify(stored ?? {
			opinions,
			rounds,
			conflicts,
			votes,
			final,
			consensus,
			timeline
		}, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `hireflow-council-${candidateId}.json`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const seatState = (key) => {
		if (opinions.some((o) => o.agent === key)) return "done";
		if (live.running && (live.activeNode === key || live.doneNodes.has("evidence"))) return "thinking";
		return "idle";
	};
	const selected = selectedAgent ? opinions.find((o) => o.agent === selectedAgent) : null;
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 6,
		label: "Loading the boardroom"
	});
	if (!data?.candidate) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Candidate not found",
		description: "This candidate may have been removed."
	});
	const candidate = data.candidate;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "panel relative overflow-hidden p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/debate",
						className: "focus-ring inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " All council sessions"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-[0.16em] text-primary",
								children: "AI hiring council"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 font-display text-3xl font-semibold",
								children: candidate.full_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									candidate.headline ?? "No headline parsed",
									" · ",
									candidate.years_experience ?? 0,
									" yrs ·",
									" ",
									candidate.location ?? "location unknown"
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: jobId,
									onChange: (e) => setJobId(e.target.value),
									className: "focus-ring rounded-lg border border-border bg-background px-3 py-2 text-sm",
									"aria-label": "Role to deliberate against",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "No specific role"
									}), applications.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: a.job_id,
										children: [
											a.job?.title ?? "Role",
											" ",
											a.match_score ? `· ${a.match_score}/100` : ""
										]
									}, a.id))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => runCouncil(false),
									disabled: live.running,
									className: "focus-ring inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60",
									children: [live.running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "h-4 w-4" }), live.running ? "Council in session…" : stored ? "Re-run council" : "Convene council"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setWhatIf((v) => !v),
									className: "focus-ring inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-accent" }), " What-if"]
								}),
								(stored || live.final) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: exportSession,
									className: "focus-ring inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Export"]
								})
							]
						})]
					}),
					(live.running || timeline.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowTimeline, {
							nodes: GRAPH_NODES,
							activeNode: live.activeNode,
							doneNodes: live.doneNodes.size ? live.doneNodes : new Set(timeline.map((t) => t.node))
						})
					})
				]
			}),
			live.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InlineAlert, {
				tone: "danger",
				title: "The council could not finish",
				children: live.error
			}) : null,
			whatIf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "What-if simulation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setWhatIf(false),
							className: "focus-ring rounded p-1 text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Change the inputs and re-run the council. Simulated sessions are stored separately and never overwrite the real recommendation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-4 sm:grid-cols-3",
						children: SCENARIO_FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: f.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums font-medium",
									children: [scenario[f.key] ?? 0, f.unit]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: f.min,
								max: f.max,
								step: f.step,
								value: scenario[f.key] ?? 0,
								onChange: (e) => setScenario((s) => ({
									...s,
									[f.key]: Number(e.target.value)
								})),
								className: "mt-2 w-full accent-[var(--accent)]"
							})]
						}, f.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: scenario.add_certification ?? "",
							onChange: (e) => setScenario((s) => ({
								...s,
								add_certification: e.target.value
							})),
							placeholder: "Add a certification (e.g. AWS Solutions Architect)",
							className: "focus-ring rounded-lg border border-border bg-background px-3 py-2 text-sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: scenario.note ?? "",
							onChange: (e) => setScenario((s) => ({
								...s,
								note: e.target.value
							})),
							placeholder: "Recruiter note for the council",
							className: "focus-ring rounded-lg border border-border bg-background px-3 py-2 text-sm"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => runCouncil(true),
						disabled: live.running,
						className: "focus-ring mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), " Run simulated council"]
					})
				]
			}) : null,
			showing === "none" && !live.running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gavel, { className: "size-6" }),
				title: "The council has not deliberated yet",
				description: "Convene the hiring council to have ten specialist agents independently evaluate this candidate, cross-examine each other and vote."
			}) : null,
			(live.running || opinions.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: "The boardroom"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						opinions.length,
						"/",
						COUNCIL.length,
						" agents reported"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5",
				children: COUNCIL.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CouncilSeat, {
					agentKey: agent.key,
					opinion: opinions.find((o) => o.agent === agent.key),
					state: seatState(agent.key),
					selected: selectedAgent === agent.key,
					onSelect: () => setSelectedAgent((k) => k === agent.key ? null : agent.key)
				}, agent.key))
			})] }),
			selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentAvatar, {
								agent: selected.agent,
								size: 40
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-semibold",
								children: AGENT_BY_KEY[selected.agent].name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: AGENT_BY_KEY[selected.agent].mandate
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerdictBadge, { verdict: selected.verdict }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
										tone: "info",
										children: [selected.confidence, "% confidence"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelectedAgent(null),
										className: "focus-ring rounded p-1 text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-foreground/90",
						children: selected.reasoning
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-5 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
									children: "Arguments"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1.5 text-sm",
									children: selected.arguments.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-1 h-3 w-3 shrink-0 text-success" }), a]
									}, i))
								}),
								selected.concerns.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground",
									children: "Concerns"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1.5 text-sm text-warning",
									children: selected.concerns.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c] }, i))
								})] }) : null
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
									children: "Evidence used"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceList, { evidence: selected.evidence })
								}),
								selected.data_gaps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-foreground",
										children: "Data gaps: "
									}), selected.data_gaps.join(", ")]
								}) : null
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
									children: "Decision path"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-2 space-y-2",
									children: selected.decision_path.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-5 shrink-0 place-items-center rounded-full border border-border text-[10px]",
											children: i + 1
										}), s]
									}, i))
								}),
								selected.supporting_data.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "mt-4 space-y-1 text-xs",
									children: selected.supporting_data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-3 border-b border-border/50 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: d.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-medium",
											children: d.value
										})]
									}, i))
								}) : null
							] })
						]
					})
				]
			}) : null,
			(rounds.length > 0 || votes.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[1.6fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Cross-examination"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Agents challenge each other's evidence. Positions that changed are marked."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 space-y-3",
							children: rounds.length ? rounds.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DebateBubble, { turn: t }, i)) : live.running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Waiting for the floor to open…"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No cross-examination was recorded for this session."
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "panel flex flex-col items-center p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsensusGauge, {
							value: consensus,
							sub: consensus >= 75 ? "The council is aligned" : consensus >= 45 ? "Meaningful disagreement remains" : "The council is split — human judgement required"
						})
					}), votes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "panel p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-semibold",
							children: "Weighted vote"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoteDistribution, { votes })
						})]
					}) : null]
				})]
			}),
			conflicts.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-semibold",
				children: "Disagreements detected"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3 lg:grid-cols-2",
				children: conflicts.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConflictCard, { conflict: c }, i))
			})] }) : null,
			final ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel relative overflow-hidden p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_100%_0%,color-mix(in_oklab,var(--primary)_10%,transparent),transparent)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "h-5 w-5 text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Final council recommendation"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerdictBadge, {
									verdict: final.recommendation,
									className: "ml-auto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: "info",
									children: [final.confidence, "% confidence"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: "accent",
									children: [final.consensus, "% consensus"]
								}),
								stored?.is_simulation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "warning",
									children: "simulated"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-4xl text-sm leading-relaxed text-foreground/90",
							children: final.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 grid gap-4 md:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Promotion probability",
									value: `${final.promotion_probability}%`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Predicted retention",
									value: `${final.retention_prediction}%`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									label: "Expected ROI",
									value: final.expected_roi || "—",
									small: true
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid gap-6 lg:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
									children: "Decisive reasons"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1.5 text-sm",
									children: final.reasons.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-1 h-3 w-3 shrink-0 text-success" }), r]
									}, i))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
										children: "Risk & dissent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: final.risk_analysis
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-2 space-y-1 text-sm text-warning",
										children: final.dissent.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", d] }, i))
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
										children: "Business impact"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: final.business_impact
									}),
									final.conditions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground",
										children: "Conditions"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-2 space-y-1 text-sm",
										children: final.conditions.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c] }, i))
									})] }) : null
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid gap-6 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
								children: "Evidence behind the decision"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceList, { evidence: final.evidence })
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
								children: "Recommended next actions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-1.5 text-sm",
								children: final.next_actions.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" }), a]
								}, i))
							})] })]
						})
					]
				})]
			}) : null,
			graph?.nodes?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Reasoning graph"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "How evidence flowed into each agent, where positions collided, and what drove the final call."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReasoningGraphView, { graph })
					})
				]
			}) : null,
			activeDebateId && final ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Your decision"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "The council advises; a human decides. Every action below is written to the audit trail with the AI recommendation it replaced."
					}),
					stored?.human_decision ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-lg border border-success/30 bg-success/[0.06] p-3 text-sm",
						children: [
							"Recorded decision: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: VERDICT_LABEL[stored.human_decision] ?? stored.human_decision
							}),
							stored.human_override ? " (override)" : "",
							stored.human_comment ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [" — ", stored.human_comment]
							}) : null
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: comment,
						onChange: (e) => setComment(e.target.value),
						rows: 2,
						placeholder: "Why? (stored with the decision)",
						className: "focus-ring mt-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => decision.mutate({ decision: "approved" }),
								disabled: decision.isPending,
								className: "focus-ring inline-flex items-center gap-2 rounded-lg bg-success px-4 py-2 text-sm font-medium text-background disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { className: "h-4 w-4" }), " Accept recommendation"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => decision.mutate({ decision: "rejected" }),
								disabled: decision.isPending,
								className: "focus-ring inline-flex items-center gap-2 rounded-lg border border-destructive/40 px-4 py-2 text-sm font-medium text-destructive disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, { className: "h-4 w-4" }), " Reject recommendation"]
							}),
							[
								"strong_hire",
								"hire",
								"hold",
								"reject"
							].filter((v) => v !== final.recommendation).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => decision.mutate({
									decision: "overridden",
									overrideTo: v
								}),
								disabled: decision.isPending,
								className: "focus-ring rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-60",
								children: ["Override → ", VERDICT_LABEL[v]]
							}, v))
						]
					})
				]
			}) : null,
			activeDebateId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-lg font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "h-4 w-4 text-primary" }), " Ask the council"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Interrogate this exact transcript — answers cite the agents and evidence they came from."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-1.5",
						children: SUGGESTED_QUESTIONS.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => ask.mutate(q),
							disabled: ask.isPending,
							className: "focus-ring rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground disabled:opacity-60",
							children: q
						}, q))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [(messages ?? []).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("rounded-xl border p-3 text-sm", m.role === "user" ? "border-primary/30 bg-primary/[0.06]" : "border-border/60 bg-card/50"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] uppercase tracking-wide text-muted-foreground",
									children: [m.role === "user" ? "You" : "Council moderator", m.confidence ? ` · ${m.confidence}% confidence` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 whitespace-pre-wrap leading-relaxed",
									children: m.content
								}),
								m.evidence?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceList, {
										evidence: m.evidence,
										compact: true
									})
								}) : null,
								m.agents?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex flex-wrap gap-1",
									children: m.agents.map((a) => AGENT_BY_KEY[a] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md border px-1.5 py-0.5 text-[10px]",
										style: {
											color: AGENT_BY_KEY[a].color,
											borderColor: `${AGENT_BY_KEY[a].color}44`
										},
										children: AGENT_BY_KEY[a].short
									}, a) : null)
								}) : null
							]
						}, m.id)), ask.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Reviewing the transcript…"]
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-3 flex gap-2",
						onSubmit: (e) => {
							e.preventDefault();
							if (question.trim()) ask.mutate(question.trim());
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: question,
							onChange: (e) => setQuestion(e.target.value),
							placeholder: "Why did the Budget Agent disagree?",
							className: "focus-ring flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: ask.isPending || !question.trim(),
							className: "focus-ring inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
						})]
					})
				]
			}) : null,
			debates.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: "Session history"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 divide-y divide-border/60",
					children: debates.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setLive(EMPTY);
							setViewDebateId(d.id);
							setSelectedAgent(null);
						},
						className: cn("focus-ring flex w-full flex-wrap items-center gap-3 py-2.5 text-left text-sm", (viewDebateId ?? stored?.id) === d.id && "text-primary"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 truncate",
								children: d.title
							}),
							d.is_simulation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "accent",
								children: "what-if"
							}) : null,
							d.recommendation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerdictBadge, { verdict: d.recommendation }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground tabular-nums",
								children: [d.consensus, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: new Date(d.created_at).toLocaleString()
							})
						]
					}, d.id))
				})]
			}) : null
		]
	});
}
function Metric({ label, value, small }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border/60 bg-background/40 p-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] uppercase tracking-wide text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("mt-1 font-display font-semibold", small ? "text-sm leading-snug" : "text-2xl tabular-nums"),
			children: value
		})]
	});
}
//#endregion
export { Boardroom as component };
