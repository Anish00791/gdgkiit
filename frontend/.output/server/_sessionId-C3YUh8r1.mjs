import { o as __toESM } from "./_runtime.mjs";
import { t as supabase } from "./_ssr/client-CFjc3-zE.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "./_libs/tanstack__react-query.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { a as Route$3 } from "./_ssr/router-Bf-IeJqy.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { a as Pill, c as ScoreRing, r as LoadingPanel } from "./_ssr/ui-kit-8AXO-XKI.mjs";
import { Et as ArrowLeft, L as NotebookPen, Q as Gauge, R as Mic, T as Send, ct as Circle, j as Radio, mt as ChevronDown, q as LoaderCircle, r as WandSparkles, tt as FileText, v as Square, xt as BrainCircuit, y as Sparkles } from "./_libs/lucide-react.mjs";
import { t as useServerFn } from "./_ssr/useServerFn-CrZF2pjq.mjs";
import { l as ROUND_LABEL, m as speechStats } from "./_ssr/interview-CUYuDPD8.mjs";
import { a as HeatmapStrip, c as SignalGrid, i as FeedbackChip, l as WaveMeter, n as CompetencyRadar, o as MetricBar, r as EmotionStrip, s as RecommendationBadge, t as Button } from "./_ssr/button-ZZCqcWR4.mjs";
import { a as captureFrame, c as interviewCopilot, f as stopStream, i as blobToBase64, m as transcribeAnswer, n as addInterviewNote, o as finalizeInterview, p as submitAnswer, r as analyzeFrames, t as VoiceRecorder, u as requestMedia } from "./_ssr/media-c0PLGEh6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_sessionId-C3YUh8r1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
function InterviewRoom() {
	const { sessionId } = Route$3.useParams();
	const { data, isLoading, refetch } = useQuery({
		queryKey: ["interview-session", sessionId],
		queryFn: async () => {
			const [{ data: session, error }, { data: turns }, { data: signals }, { data: notes }] = await Promise.all([
				supabase.from("interview_sessions").select("*, candidate:candidates(id, full_name, headline, years_experience), job:jobs(id, title, seniority)").eq("id", sessionId).maybeSingle(),
				supabase.from("interview_turns").select("*").eq("session_id", sessionId).order("turn_index"),
				supabase.from("interview_signals").select("*").eq("session_id", sessionId).order("offset_ms"),
				supabase.from("interview_notes").select("*").eq("session_id", sessionId).order("created_at")
			]);
			if (error) throw error;
			return {
				session,
				turns: turns ?? [],
				signals: signals ?? [],
				notes: notes ?? []
			};
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 6,
		label: "Loading interview room"
	});
	if (!data?.session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "This interview session no longer exists."
	});
	const session = data.session;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/simulator",
						className: "mb-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " All interviews"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-semibold text-foreground",
						children: session.candidate?.full_name ?? "Candidate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							session.job?.title ?? "No role linked",
							" · Round ",
							session.round_number,
							" ·",
							" ",
							ROUND_LABEL[session.round_type] ?? session.round_type,
							" · ",
							session.difficulty,
							" ·",
							" ",
							session.company_type,
							" style · model ",
							session.model_version
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [session.recommendation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecommendationBadge, {
					decision: session.recommendation,
					confidence: session.recommendation_confidence
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					tone: session.status === "in_progress" ? "amber" : "neutral",
					children: session.status === "in_progress" ? "Interview in progress" : session.status
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
					score: session.overall_score,
					size: 56
				})]
			})]
		}), session.status === "completed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportView, {
			session,
			turns: data.turns,
			signals: data.signals,
			notes: data.notes,
			onChange: refetch
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveView, {
			session,
			turns: data.turns,
			signals: data.signals,
			notes: data.notes,
			onChange: async () => {
				await refetch();
			}
		})]
	});
}
function LiveView({ session, turns, signals, notes, onChange }) {
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const recorderRef = (0, import_react.useRef)(null);
	const frameTimer = (0, import_react.useRef)(void 0);
	const tickTimer = (0, import_react.useRef)(void 0);
	const current = (0, import_react.useMemo)(() => turns.find((t) => !t.answered_at) ?? null, [turns]);
	const answered = turns.filter((t) => t.answered_at);
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [level, setLevel] = (0, import_react.useState)(0);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [transcript, setTranscript] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [feedback, setFeedback] = (0, import_react.useState)([]);
	const [liveSignal, setLiveSignal] = (0, import_react.useState)(null);
	const [copilot, setCopilot] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const analyze = useServerFn(analyzeFrames);
	const transcribe = useServerFn(transcribeAnswer);
	const submit = useServerFn(submitAnswer);
	const finalize = useServerFn(finalizeInterview);
	const hints = useServerFn(interviewCopilot);
	const saveNote = useServerFn(addInterviewNote);
	(0, import_react.useEffect)(() => {
		setCode(current?.code_submission ?? "");
		setTranscript("");
	}, [current?.id]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		(async () => {
			try {
				const stream = await requestMedia();
				if (cancelled) return stopStream(stream);
				streamRef.current = stream;
				if (videoRef.current) {
					videoRef.current.srcObject = stream;
					await videoRef.current.play().catch(() => void 0);
				}
			} catch {
				toast.error("Camera and microphone access is required for this interview.");
			}
		})();
		return () => {
			cancelled = true;
			if (frameTimer.current) clearInterval(frameTimer.current);
			if (tickTimer.current) clearInterval(tickTimer.current);
			recorderRef.current?.stop().catch(() => void 0);
			stopStream(streamRef.current);
		};
	}, []);
	const sampleFrames = (0, import_react.useCallback)(async () => {
		if (!videoRef.current || !current) return;
		const frames = [captureFrame(videoRef.current)].filter(Boolean);
		if (!frames.length) return;
		try {
			const reading = await analyze({ data: {
				sessionId: session.id,
				turnIndex: current.turn_index,
				offsetMs: Math.round((recorderRef.current?.seconds ?? 0) * 1e3),
				frames
			} });
			setLiveSignal(reading);
		} catch {}
	}, [
		analyze,
		current,
		session.id
	]);
	function startRecording() {
		const stream = streamRef.current;
		if (!stream) {
			toast.error("Camera not ready yet.");
			return;
		}
		const rec = new VoiceRecorder();
		rec.start(stream, setLevel);
		recorderRef.current = rec;
		setRecording(true);
		setElapsed(0);
		setFeedback([]);
		tickTimer.current = setInterval(() => setElapsed((s) => s + 1), 1e3);
		sampleFrames();
		frameTimer.current = setInterval(() => void sampleFrames(), 14e3);
	}
	async function stopAndSubmit() {
		if (!current || !recorderRef.current) return;
		if (frameTimer.current) clearInterval(frameTimer.current);
		if (tickTimer.current) clearInterval(tickTimer.current);
		setRecording(false);
		const { blob, seconds } = await recorderRef.current.stop();
		recorderRef.current = null;
		let text = transcript.trim();
		if (blob.size > 4096) {
			setBusy("Transcribing your answer…");
			try {
				const b64 = await blobToBase64(blob);
				const res = await transcribe({ data: { audioBase64: b64 } });
				if (res.text.trim()) text = res.text.trim();
			} catch (e) {
				toast.error(e?.message ?? "Transcription failed — type the answer instead.");
			}
		}
		setBusy(null);
		if (!text) {
			setTranscript("");
			toast.error("No speech captured. Record again or type the answer below.");
			return;
		}
		setTranscript(text);
		await evaluate(text, Math.max(seconds, 1));
	}
	async function evaluate(text, seconds) {
		if (!current) return;
		setBusy("Assessing the answer and preparing the next question…");
		try {
			const result = await submit({ data: {
				sessionId: session.id,
				turnIndex: current.turn_index,
				transcript: text,
				seconds: Math.round(seconds),
				...code ? { code } : {}
			} });
			setFeedback(result.live_feedback ?? []);
			setTranscript("");
			await onChange();
			if (result.finished) toast.success("All questions answered — generate the report.");
		} catch (e) {
			toast.error(e?.message ?? "The assessor could not evaluate that answer.");
		} finally {
			setBusy(null);
		}
	}
	const liveScores = session.live_scores?.entries ?? [];
	const stats = transcript ? speechStats(transcript, Math.max(elapsed, 1)) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 xl:grid-cols-[1.55fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel overflow-hidden p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-video w-full bg-black",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: videoRef,
								muted: true,
								playsInline: true,
								className: "size-full object-cover"
							}),
							recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-3 left-3 flex items-center gap-2 rounded-full border border-destructive/40 bg-black/60 px-3 py-1 text-[11px] text-destructive backdrop-blur",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-2 animate-pulse fill-current" }),
									" REC ",
									formatTime(elapsed)
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-3 bottom-3 left-3 flex flex-wrap items-end justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border border-white/10 bg-black/50 px-3 py-2 backdrop-blur",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveMeter, {
										level,
										active: recording
									})
								}), liveSignal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-xs rounded-xl border border-white/10 bg-black/55 p-3 backdrop-blur",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-2 text-[10px] tracking-[0.18em] text-white/50 uppercase",
										children: "Live signals"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
												label: "Eye Contact",
												value: liveSignal.face?.["Eye Contact"] ?? 0,
												compact: true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
												label: "Confidence",
												value: liveSignal.face?.["Confidence"] ?? 0,
												compact: true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
												label: "Stress Level",
												value: liveSignal.face?.["Stress Level"] ?? 0,
												compact: true
											})
										]
									})]
								}) : null]
							})
						]
					})
				}),
				current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-4 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
										tone: "primary",
										children: [
											"Question ",
											current.turn_index + 1,
											" of ",
											session.planned_questions
										]
									}),
									current.is_follow_up ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "amber",
										children: "Adaptive follow-up"
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "neutral",
										children: current.competency
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] text-muted-foreground",
								children: [answered.length, " answered"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg leading-relaxed text-foreground",
							children: current.question
						}),
						current.question_rationale ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs leading-relaxed text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "Why this question:"
								}),
								" ",
								current.question_rationale
							]
						}) : null,
						(current.expected_signals ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: current.expected_signals.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-muted px-2 py-1 text-[11px] text-muted-foreground",
								children: s
							}, s))
						}) : null,
						(current.kind === "coding" || session.round_type === "coding") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Code submission (evaluated for correctness, complexity, readability and structure)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: code,
									onChange: (e) => setCode(e.target.value),
									rows: 10,
									spellCheck: false,
									className: "font-mono text-xs",
									placeholder: "// write your solution here"
								}),
								(current.evaluation?.test_cases ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border/60 bg-card/40 p-3 text-[11px] text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-1 text-foreground/80",
										children: "Test cases"
									}), current.evaluation.test_cases.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono",
										children: [
											t.input,
											" → ",
											t.expected
										]
									}, i))]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [
								recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "destructive",
									className: "gap-2",
									onClick: () => void stopAndSubmit(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" }), " Stop & submit answer"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "gap-2",
									disabled: Boolean(busy),
									onClick: startRecording,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" }), " Record answer"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "secondary",
									className: "gap-2",
									disabled: Boolean(busy) || !transcript.trim(),
									onClick: () => void evaluate(transcript.trim(), Math.max(elapsed, 20)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), " Submit typed answer"]
								}),
								busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }),
										" ",
										busy
									]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: transcript,
							onChange: (e) => setTranscript(e.target.value),
							rows: 4,
							placeholder: "Live transcript appears here after recording — edit it if the transcription missed something, or type the answer directly.",
							className: "text-sm"
						}),
						stats ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] text-muted-foreground",
							children: [
								stats.words,
								" words · ",
								stats.wpm,
								" wpm · ",
								stats.fillers,
								" fillers · ",
								stats.lexical_diversity,
								"% lexical diversity"
							]
						}) : null,
						feedback.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: feedback.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedbackChip, { text: f }, f))
						}) : null
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mx-auto size-6 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-foreground",
							children: [
								"All ",
								answered.length,
								" questions answered."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Generate the executive report to score the interview, run the resume-consistency check and record the hiring recommendation in the audit trail."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "gap-2",
							disabled: Boolean(busy),
							onClick: async () => {
								setBusy("Generating the executive report…");
								try {
									await finalize({ data: { sessionId: session.id } });
									await onChange();
									toast.success("Interview report ready");
								} catch (e) {
									toast.error(e?.message ?? "Report generation failed.");
								} finally {
									setBusy(null);
								}
							},
							children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " Generate report"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnsweredList, { turns: answered })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-foreground",
							children: "Live scorecard"
						})]
					}), liveScores.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetencyRadar, { entries: liveScores.map((s) => ({
						key: s.key,
						value: s.value
					})) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 space-y-2.5",
						children: liveScores.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
							label: s.key,
							value: s.value,
							hint: s.reason
						}, s.key))
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Scores appear after the first answer is assessed."
					})]
				}),
				liveSignal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-foreground",
							children: "Emotion & behaviour"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmotionStrip, { emotion: liveSignal.emotion }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
							title: "Facial signals",
							data: liveSignal.face
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
							title: "Body language",
							data: liveSignal.body
						}),
						liveSignal.notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: liveSignal.notes
						}) : null
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground",
								children: "Recruiter copilot"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "secondary",
							className: "gap-1.5",
							onClick: async () => {
								try {
									setCopilot(await hints({ data: { sessionId: session.id } }));
								} catch (e) {
									toast.error(e?.message ?? "Copilot unavailable right now.");
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "size-3.5" }), " Suggest"]
						})]
					}), copilot ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopilotList, {
								title: "Sharper probes",
								items: copilot.probes
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopilotList, {
								title: "Watch for",
								items: copilot.watch_for
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopilotList, {
								title: "Unverified claims",
								items: copilot.risks
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Ask the copilot for follow-up probes grounded in what the candidate has actually said so far."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotebookPen, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground",
								children: "Panel notes"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground/85",
								children: [n.body, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-[10px] text-muted-foreground",
									children: new Date(n.created_at).toLocaleTimeString()
								})]
							}, n.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: note,
							onChange: (e) => setNote(e.target.value),
							rows: 3,
							placeholder: "Add a human observation…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "secondary",
							disabled: !note.trim(),
							onClick: async () => {
								try {
									await saveNote({ data: {
										sessionId: session.id,
										turnIndex: current?.turn_index ?? null,
										body: note.trim()
									} });
									setNote("");
									await onChange();
								} catch (e) {
									toast.error(e?.message ?? "Could not save the note.");
								}
							},
							children: "Save note"
						})
					]
				})
			]
		})]
	});
}
function CopilotList({ title, items }) {
	if (!items?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-1 text-[10px] tracking-[0.18em] text-muted-foreground uppercase",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1",
		children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "rounded-lg border border-border/60 bg-card/40 p-2 text-foreground/85",
			children: i
		}, i))
	})] });
}
function formatTime(s) {
	return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
function AnsweredList({ turns }) {
	if (!turns.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel space-y-2 p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-1 text-sm font-semibold text-foreground",
			children: "Answered so far"
		}), turns.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurnCard, { turn: t }, t.id))]
	});
}
function TurnCard({ turn }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const scores = turn.scores ?? {};
	const evaluation = turn.evaluation ?? {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border/60 bg-card/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((o) => !o),
			className: "flex w-full items-center gap-3 p-3 text-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-[11px] text-muted-foreground",
					children: ["Q", turn.turn_index + 1]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 flex-1 truncate text-sm text-foreground/90",
					children: turn.question
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs text-foreground/80",
					children: Math.round(scores.overall ?? 0)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 text-muted-foreground transition ${open ? "rotate-180" : ""}` })
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 border-t border-border/60 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs leading-relaxed whitespace-pre-wrap text-foreground/80",
					children: turn.answer_transcript
				}),
				(turn.keywords ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: turn.keywords.map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `rounded-md px-2 py-0.5 text-[11px] ${k.kind === "issue" ? "bg-destructive/12 text-destructive" : k.kind === "technical" ? "bg-primary/12 text-primary" : "bg-muted text-muted-foreground"}`,
						children: k.term
					}, `${k.term}-${i}`))
				}) : null,
				evaluation.reasoning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs leading-relaxed text-muted-foreground",
					children: evaluation.reasoning
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						"correctness",
						"depth",
						"logical_thinking",
						"problem_solving",
						"system_design",
						"coding_knowledge",
						"project_understanding",
						"architecture",
						"real_world_thinking"
					].filter((k) => typeof evaluation[k] === "number").map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
						label: k.replace(/_/g, " "),
						value: evaluation[k],
						compact: true
					}, k))
				}),
				scores.speech ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-[11px] text-muted-foreground",
					children: [
						scores.speech.words,
						" words · ",
						scores.speech.wpm,
						" wpm · ",
						scores.speech.fillers,
						" fillers ·",
						" ",
						turn.answer_seconds,
						"s"
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
						title: "Voice analysis",
						data: scores.voice
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
						title: "Observed behaviour",
						data: scores.observed?.face
					})]
				}),
				evaluation.consistency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border/60 bg-card/40 p-3 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-foreground/85",
						children: ["Resume consistency: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono",
							children: [evaluation.consistency.score, "/100"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted-foreground",
						children: evaluation.consistency.note
					})]
				}) : null,
				turn.code_submission ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto rounded-lg border border-border/60 bg-background/60 p-3 font-mono text-[11px] text-foreground/80",
					children: turn.code_submission
				}) : null
			]
		}) : null]
	});
}
function ReportView({ session, turns, signals, notes, onChange }) {
	const summary = session.summary ?? {};
	const rec = summary.hiring_recommendation ?? {};
	const coach = session.coach ?? {};
	const scores = session.live_scores?.entries ?? [];
	const signalSummary = session.signal_summary ?? {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-4 p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold text-foreground",
							children: "Executive summary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecommendationBadge, {
							decision: session.recommendation,
							confidence: session.recommendation_confidence
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-foreground/85",
						children: summary.executive_summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								title: "Technical level",
								body: summary.technical_level
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								title: "Communication",
								body: summary.communication
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								title: "Leadership",
								body: summary.leadership
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListBlock, {
								title: "Strengths",
								items: summary.strengths,
								tone: "success"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListBlock, {
								title: "Weaknesses",
								items: summary.weaknesses,
								tone: "warning"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListBlock, {
								title: "Risk factors",
								items: summary.risk_factors,
								tone: "warning"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListBlock, {
								title: "Training needs",
								items: summary.training_needs
							})
						]
					}),
					summary.salary_range ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-card/40 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Suggested salary range"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-xl text-foreground",
								children: [
									summary.salary_range.currency,
									" ",
									summary.salary_range.min?.toLocaleString(),
									" –",
									" ",
									summary.salary_range.max?.toLocaleString()
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: summary.salary_range.note
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-primary/25 bg-primary/6 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-primary",
								children: "Why this recommendation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-foreground/85",
								children: rec.why
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid gap-3 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListBlock, {
									title: "Interview evidence",
									items: rec.transcript_support
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListBlock, {
									title: "Resume evidence",
									items: rec.resume_support
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-2 text-sm font-semibold text-foreground",
							children: "Competency profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetencyRadar, { entries: scores.map((s) => ({
							key: s.key,
							value: s.value
						})) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 space-y-2.5",
							children: scores.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
								label: s.key,
								value: s.value,
								hint: s.reason
							}, s.key))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel space-y-3 p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground",
								children: "Aggregated signals"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmotionStrip, { emotion: signalSummary.emotion }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
								title: "Voice",
								data: signalSummary.voice
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
								title: "Facial",
								data: signalSummary.face
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalGrid, {
								title: "Body language",
								data: signalSummary.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: [
									signals.length,
									" multimodal readings captured across ",
									turns.filter((t) => t.answered_at).length,
									" answers."
								]
							})
						]
					}), session.consistency?.score !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel space-y-2 p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground",
								children: "Resume consistency check"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
								label: "Consistency",
								value: session.consistency.score ?? 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: session.consistency.note
							}),
							(session.consistency.flags ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-lg border border-warning/25 bg-warning/8 p-2 text-[11px] text-warning",
								children: f
							}, f))
						]
					}) : null]
				})]
			}),
			(session.heatmap ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-3 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold text-foreground",
					children: "Interview heatmap"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeatmapStrip, { points: session.heatmap })]
			}) : null,
			coach.items?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-foreground",
							children: "Improvement coach"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: coach.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: coach.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border/60 bg-card/40 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-foreground",
									children: i.area
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: i.advice
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-[11px] text-primary",
									children: ["Drill: ", i.drill]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: [
										"Expected improvement in ~",
										i.improvement_weeks,
										" weeks"
									]
								})
							]
						}, i.area))
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-2 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-1 text-sm font-semibold text-foreground",
					children: "Full replay"
				}), turns.filter((t) => t.answered_at).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurnCard, { turn: t }, t.id))]
			}),
			notes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-2 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold text-foreground",
					children: "Panel notes"
				}), notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground/85",
					children: n.body
				}, n.id))]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "secondary",
					className: "gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/twin/$candidateId",
						params: { candidateId: session.candidate_id },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "size-4" }), " Feed into Digital Twin"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "gap-2",
					onClick: onChange,
					children: "Refresh"
				})]
			})
		]
	});
}
function Detail({ title, body }) {
	if (!body) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border/60 bg-card/40 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] tracking-[0.16em] text-muted-foreground uppercase",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs leading-relaxed text-foreground/85",
			children: body
		})]
	});
}
function ListBlock({ title, items, tone = "neutral" }) {
	if (!items?.length) return null;
	const dot = tone === "success" ? "bg-success" : tone === "warning" ? "bg-warning" : "bg-primary";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-1.5 text-[11px] tracking-[0.16em] text-muted-foreground uppercase",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1.5",
		children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-2 text-xs leading-relaxed text-foreground/85",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1.5 size-1.5 shrink-0 rounded-full ${dot}` }), i]
		}, i))
	})] });
}
//#endregion
export { InterviewRoom as component };
