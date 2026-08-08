import { i as chatJson, n as DEFAULT_MODEL, s as parseLooseJson, t as AiGatewayError } from "./ai-gateway.server-ClTUOcmP.mjs";
import { n as createServerFn } from "./server-C8CkcTPM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DEQn9RB-.mjs";
import { a as FACE_KEYS, d as SCORE_KEYS, f as VOICE_KEYS, i as EMOTION_KEYS, l as ROUND_LABEL, m as speechStats, o as INTERVIEW_MODEL_VERSION, p as clampScore, t as BODY_KEYS } from "./interview-CUYuDPD8.mjs";
import { t as createServerRpc } from "./createServerRpc-CVh6JnVD.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/interview.functions-CbEJ_3F9.js
/**
* AI Interview Simulator — server-only prompt construction and multimodal calls.
*/
var GATEWAY = "https://ai.gateway.lovable.dev/v1";
function apiKey() {
	const key = processModule.env["LOVABLE_API_KEY"];
	if (!key) throw new AiGatewayError(500, "AI is not configured (missing gateway key).");
	return key;
}
function friendly(status, body) {
	if (status === 429) return "AI rate limit reached. Please retry in a few seconds.";
	if (status === 402) return "AI credits exhausted. Add credits to continue using AI features.";
	return `AI request failed (${status}): ${body.slice(0, 300)}`;
}
/** Multimodal chat call (text + optional image frames) that must return JSON. */
async function visionJson(system, text, images) {
	const content = [{
		type: "text",
		text
	}];
	for (const url of images) content.push({
		type: "image_url",
		image_url: { url }
	});
	const res = await fetch(`${GATEWAY}/chat/completions`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"Lovable-API-Key": apiKey()
		},
		body: JSON.stringify({
			model: DEFAULT_MODEL,
			messages: [{
				role: "system",
				content: system
			}, {
				role: "user",
				content
			}],
			response_format: { type: "json_object" }
		})
	});
	if (!res.ok) {
		const body = await res.text();
		console.error(`[interview:vision] ${res.status} ${body}`);
		throw new AiGatewayError(res.status, friendly(res.status, body));
	}
	const data = await res.json();
	return parseLooseJson(data.choices?.[0]?.message?.content ?? "");
}
/** Speech-to-text for a recorded answer. Expects a complete WAV file. */
async function transcribeWav(bytes) {
	const form = new FormData();
	form.append("model", "openai/gpt-4o-mini-transcribe");
	form.append("file", new Blob([bytes], { type: "audio/wav" }), "answer.wav");
	const res = await fetch(`${GATEWAY}/audio/transcriptions`, {
		method: "POST",
		headers: { "Lovable-API-Key": apiKey() },
		body: form
	});
	if (!res.ok) {
		const body = await res.text();
		console.error(`[interview:stt] ${res.status} ${body}`);
		throw new AiGatewayError(res.status, friendly(res.status, body));
	}
	return (await res.json()).text ?? "";
}
var INTERVIEWER_SYSTEM = `You are HireFlow's AI Interviewer — a senior engineer and hiring panellist.
You run adaptive, evidence-driven interviews.

RULES
- NEVER ask a generic or reusable question. Every question must reference something concrete from the job description, the resume, a named project, a listed skill, or something the candidate just said.
- Adapt: if the previous answer was strong, go deeper or raise difficulty; if it was weak or vague, probe the gap or step back one level.
- Prefer a follow-up on the candidate's own words when they mention a specific technology, trade-off or metric.
- Ask exactly ONE question at a time, spoken in natural interviewer language, under 60 words.
- Never reference protected attributes (name origin, gender, age, nationality, marital status, photo, university prestige).
- Return ONLY JSON.`;
var EVALUATOR_SYSTEM = `You are HireFlow's AI Interview Assessor — a calibrated evaluation model combining a senior engineer, a communication coach and an I/O psychologist.

RULES
- Score 0-100 integers, calibrated and honest. Sparse or short answers get LOW confidence, not automatically low scores.
- Ground every judgement in the transcript, the measured speech statistics, the observed facial/body signals and the resume. Quote short excerpts as evidence.
- Consistency: compare spoken claims against the resume. Report a consistency score (100 = fully consistent). Describe discrepancies factually — never accuse the candidate of lying.
- Never reference protected attributes.
- Return ONLY JSON.`;
var VISION_SYSTEM = `You are HireFlow's multimodal interview observer. You receive webcam frames captured during a live interview answer.
Assess only what is visible: gaze direction, attention, expression, posture, hand movement, stability and visible tension.
Return calibrated 0-100 integers with an honest confidence. If a frame is dark, blurred or has no visible person, say so, lower confidence and return neutral values.
Never infer or mention age, gender, ethnicity, attractiveness, health or any protected attribute. Return ONLY JSON.`;
function contextBlock(ctx) {
	const job = ctx.job ?? {};
	const c = ctx.candidate ?? {};
	const app = ctx.application ?? {};
	return `ROLE
Title: ${job.title ?? "n/a"} (${job.seniority ?? "level n/a"}, ${job.department ?? "dept n/a"})
Job description: ${String(job.description ?? "").slice(0, 3e3)}
Required skills: ${(job.required_skills ?? []).join(", ") || "n/a"}
Nice to have: ${(job.nice_to_have_skills ?? []).join(", ") || "n/a"}
Minimum experience: ${job.min_experience_years ?? 0} years
Job description version pinned for this interview: v${ctx.jobVersion ?? job.current_version ?? 1}

CANDIDATE
Name: ${c.full_name ?? "candidate"}
Headline: ${c.headline ?? "n/a"}
Experience: ${c.years_experience ?? 0} years
Skills: ${(c.skills ?? []).join(", ") || "n/a"}
Projects / work history: ${JSON.stringify(c.work_history ?? []).slice(0, 2500)}
Education: ${JSON.stringify(c.education ?? []).slice(0, 800)}
Resume excerpt: ${String(c.resume_text ?? "").slice(0, 5e3)}

SCREENING RESULT
Match score: ${app.match_score ?? "n/a"}/100 · recommendation ${app.ai_recommendation ?? "n/a"}
Matched skills: ${(app.matched_skills ?? []).join(", ") || "none"}
Missing skills: ${(app.missing_skills ?? []).join(", ") || "none"}
Screening summary: ${String(app.ai_summary ?? "").slice(0, 900)}

INTERVIEW SETUP
Round ${ctx.session?.round_number ?? 1} · ${ROUND_LABEL[ctx.session?.round_type ?? "technical"]} · difficulty ${ctx.session?.difficulty ?? "standard"} · ${ctx.session?.company_type ?? "product"} company
Planned questions: ${ctx.session?.planned_questions ?? 6}

PREVIOUS ROUNDS IN THIS PIPELINE
${(ctx.priorInterviews ?? []).length ? (ctx.priorInterviews ?? []).map((i) => `- Round ${i.round_number} ${i.round_name}: rating ${i.feedback_rating ?? "n/a"}/5 · ${String(i.feedback_summary ?? i.feedback_notes ?? "no notes").slice(0, 300)}`).join("\n") : "- none"}`;
}
function transcriptBlock(turns) {
	if (!turns.length) return "No questions asked yet — this is the opening question.";
	return turns.map((t) => `Q${t.turn_index + 1}${t.is_follow_up ? " (follow-up)" : ""} [${t.competency ?? "general"}]: ${t.question}
A: ${t.answer_transcript ? String(t.answer_transcript).slice(0, 1600) : "(not answered yet)"}
${t.evaluation?.reasoning ? `Assessor: ${String(t.evaluation.reasoning).slice(0, 500)}` : ""}`).join("\n\n");
}
function nextQuestionPrompt(ctx, turns, asked) {
	const s = ctx.session ?? {};
	return `${contextBlock(ctx)}

INTERVIEW SO FAR
${transcriptBlock(turns)}

You have asked ${asked} of ${s.planned_questions ?? 6} planned questions.
Produce the NEXT question. ${asked === 0 ? "This is the opener: make it specific to this candidate's strongest relevant project or skill for this role." : "Decide between a deeper follow-up on the last answer or a new competency the round still needs to cover."}
${s.round_type === "coding" ? "This is a live coding round: pose a runnable coding problem, include starter code and 3 test cases." : ""}
${s.round_type === "system_design" ? "This is a system design round: pose an architecture problem sized to the candidate's seniority, and expect scalability, database, caching, microservices, security, monitoring and trade-off discussion." : ""}
${s.round_type === "behavioral" ? "This is a behavioral round: pose a STAR question targeting leadership, conflict resolution, ownership, decision making, time management or growth mindset." : ""}

Return ONLY JSON:
{"question":"...","competency":"short competency name","rationale":"why this question, referencing the evidence that prompted it","is_follow_up":true|false,"expected_signals":["3-4 things a strong answer demonstrates"],"kind":"question"|"coding"|"system_design"|"behavioral"${s.round_type === "coding" ? ",\"starter_code\":\"...\",\"test_cases\":[{\"input\":\"...\",\"expected\":\"...\"}]" : ""}}`;
}
function evaluationPrompt(ctx, turns, current, transcript, stats, observed, code) {
	return `${contextBlock(ctx)}

INTERVIEW SO FAR
${transcriptBlock(turns)}

CURRENT QUESTION [${current.competency ?? "general"}]: ${current.question}
Expected signals: ${JSON.stringify(current.expected_signals ?? [])}

CANDIDATE ANSWER (verbatim transcript)
"""${transcript.slice(0, 6e3)}"""
${code ? `\nCODE SUBMISSION\n\`\`\`\n${code.slice(0, 4e3)}\n\`\`\`\nEvaluate complexity, correctness, readability, optimisation, naming and architecture.` : ""}

MEASURED SPEECH STATISTICS (computed on-device from the recording, not estimated)
${JSON.stringify(stats)}

OBSERVED MULTIMODAL SIGNALS (aggregated from webcam frames analysed during this answer)
${JSON.stringify(observed ?? {})}

Produce a full assessment. Return ONLY JSON:
{
 "evaluation":{"correctness":0-100,"depth":0-100,"logical_thinking":0-100,"problem_solving":0-100,"system_design":0-100,"coding_knowledge":0-100,"project_understanding":0-100,"architecture":0-100,"real_world_thinking":0-100,
   "reasoning":"3-4 sentences citing the transcript",
   "strengths":["..."],"gaps":["..."],
   "keywords":[{"term":"exact phrase from the transcript","kind":"technical"|"confidence"|"issue"|"highlight"}],
   "consistency":{"score":0-100,"note":"how spoken claims line up with the resume","flags":["specific discrepancy or []"]}},
 "voice":{${VOICE_KEYS.map((k) => `"${k}":0-100`).join(",")}},
 "live_feedback":["2-4 SHORT coaching chips shown live, e.g. 'Speaking too fast', 'Great technical answer', 'Reduce fillers'"],
 "scores":[{"key":one of ${JSON.stringify(SCORE_KEYS)},"value":0-100,"confidence":0-100,"reason":"1-2 sentences","evidence":["2-3 concrete observations"],"transcript_support":"short quote","resume_support":"resume fact or 'not applicable'"}] (all 10, cumulative for the interview so far),
 "overall":0-100
}`;
}
function visionPrompt(round) {
	return `Analyse these webcam frames from a live ${round} interview answer. Return ONLY JSON:
{"face":{${FACE_KEYS.map((k) => `"${k}":0-100`).join(",")}},
 "body":{${BODY_KEYS.map((k) => `"${k}":0-100`).join(",")}},
 "emotion":{${EMOTION_KEYS.map((k) => `"${k}":0-100`).join(",")}},
 "confidence":0-100,
 "notes":"one sentence describing what is visible, or why the reading is unreliable"}
Remember: "Stress Level", "Looking Away", "Distraction", "Nervousness", "Head Movement" and "Movement" are RISK metrics — higher means more of that behaviour.`;
}
function summaryPrompt(ctx, turns, signals, scores) {
	return `${contextBlock(ctx)}

FULL INTERVIEW TRANSCRIPT AND ASSESSMENTS
${transcriptBlock(turns)}

PER-TURN EVALUATIONS
${turns.map((t) => `Q${t.turn_index + 1}: ${JSON.stringify(t.evaluation ?? {}).slice(0, 1200)}`).join("\n")}

AGGREGATED MULTIMODAL SIGNALS ACROSS THE INTERVIEW
${JSON.stringify(signals).slice(0, 2500)}

CUMULATIVE SCORECARD
${JSON.stringify(scores).slice(0, 2500)}

Write the executive interview report. Salary range must be grounded in the role's posted band (${ctx.job?.salary_min ?? "n/a"}–${ctx.job?.salary_max ?? "n/a"}) and the demonstrated level.

Return ONLY JSON:
{
 "summary":{"strengths":["..."],"weaknesses":["..."],"technical_level":"e.g. Strong mid-level, approaching senior","communication":"1-2 sentences","leadership":"1-2 sentences","risk_factors":["..."],"training_needs":["..."],
   "salary_range":{"min":number,"max":number,"currency":"USD","note":"..."},
   "executive_summary":"6-8 sentences for the hiring manager",
   "hiring_recommendation":{"decision":"strong_hire"|"hire"|"hold"|"reject","confidence":0-100,"why":"...","evidence":["..."],"transcript_support":["short quotes"],"resume_support":["resume facts"]}},
 "coach":{"summary":"...","items":[{"area":"...","advice":"...","drill":"concrete practice task","improvement_weeks":number}]},
 "heatmap":[{"turn_index":number,"label":"short label","kind":"excelled"|"struggled"|"nervous"|"exceptional","score":0-100,"note":"..."}],
 "consistency":{"score":0-100,"note":"...","flags":["..."]}
}`;
}
function copilotPrompt(ctx, turns) {
	return `${contextBlock(ctx)}

INTERVIEW SO FAR
${transcriptBlock(turns)}

You are the recruiter's silent copilot during this live interview. Return ONLY JSON:
{"probes":["3 sharper follow-up questions the panel could ask next, each tied to something the candidate actually said"],
 "watch_for":["2-3 evaluation hints — what to listen for in the next answer"],
 "risks":["0-2 unverified claims or thin areas worth testing"]}`;
}
/** Loads everything an interview call needs: session, turns, signals, role and candidate evidence. */
async function loadSessionContext(supabase, sessionId) {
	const { data: session, error } = await supabase.from("interview_sessions").select("*").eq("id", sessionId).maybeSingle();
	if (error) throw new Error(error.message);
	if (!session) throw new Error("Interview session not found.");
	const [{ data: candidate }, { data: turns }, { data: signals }] = await Promise.all([
		supabase.from("candidates").select("*").eq("id", session.candidate_id).maybeSingle(),
		supabase.from("interview_turns").select("*").eq("session_id", sessionId).order("turn_index"),
		supabase.from("interview_signals").select("*").eq("session_id", sessionId).order("offset_ms")
	]);
	let application = null;
	let job = null;
	let priorInterviews = [];
	if (session.application_id) {
		const { data: app } = await supabase.from("applications").select("*").eq("id", session.application_id).maybeSingle();
		application = app;
		const { data: prior } = await supabase.from("interviews").select("round_number,round_name,feedback_rating,feedback_summary,feedback_notes").eq("application_id", session.application_id).order("round_number");
		priorInterviews = prior ?? [];
	}
	const jobId = session.job_id ?? application?.job_id;
	if (jobId) {
		const { data: j } = await supabase.from("jobs").select("*").eq("id", jobId).maybeSingle();
		job = j;
	}
	return {
		session,
		candidate,
		job,
		application,
		priorInterviews,
		jobVersion: session.job_version ?? job?.current_version ?? 1,
		turns: turns ?? [],
		signals: signals ?? []
	};
}
/** Averages the multimodal signal rows captured for one answer. */
function aggregateSignals(rows) {
	if (!rows.length) return { frames: 0 };
	const acc = {
		face: {},
		body: {},
		emotion: {},
		voice: {}
	};
	for (const r of rows) for (const group of [
		"face",
		"body",
		"emotion",
		"voice"
	]) {
		const obj = r[group] ?? {};
		for (const [k, v] of Object.entries(obj)) {
			if (typeof v !== "number") continue;
			(acc[group][k] ??= []).push(v);
		}
	}
	const out = { frames: rows.length };
	for (const group of [
		"face",
		"body",
		"emotion",
		"voice"
	]) {
		const g = {};
		for (const [k, arr] of Object.entries(acc[group])) g[k] = Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
		if (Object.keys(g).length) out[group] = g;
	}
	const notes = rows.map((r) => r.notes).filter(Boolean).slice(-3);
	if (notes.length) out["observer_notes"] = notes;
	return out;
}
function decodeBase64(b64) {
	const clean = b64.includes(",") ? b64.slice(b64.indexOf(",") + 1) : b64;
	const bin = atob(clean);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return bytes;
}
/**
* AI Interview Simulator — server function boundary.
*
* Every question, evaluation, multimodal reading and final recommendation is
* produced from real evidence (job description version, resume, screening
* result, live transcript, webcam signals) and persisted so the whole
* interview stays replayable and auditable.
*/
var startInterviewSession_createServerFn_handler = createServerRpc({
	id: "47e9c2d7ed69a2213d15a75ea704bd8cb3888b77a924a571ac55eec1e842a846",
	name: "startInterviewSession",
	filename: "src/lib/interview.functions.ts"
}, (opts) => startInterviewSession.__executeServer(opts));
var startInterviewSession = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(startInterviewSession_createServerFn_handler, async ({ data, context }) => {
	const { supabase, userId } = context;
	let jobId = null;
	let jobVersion = null;
	let roundNumber = 1;
	if (data.applicationId) {
		const { data: app } = await supabase.from("applications").select("job_id, job_version").eq("id", data.applicationId).maybeSingle();
		jobId = app?.job_id ?? null;
		jobVersion = app?.job_version ?? null;
		const { count } = await supabase.from("interview_sessions").select("id", {
			count: "exact",
			head: true
		}).eq("application_id", data.applicationId);
		roundNumber = (count ?? 0) + 1;
	}
	const { data: session, error } = await supabase.from("interview_sessions").insert({
		candidate_id: data.candidateId,
		application_id: data.applicationId ?? null,
		job_id: jobId,
		job_version: jobVersion,
		round_number: roundNumber,
		round_type: data.roundType,
		difficulty: data.difficulty,
		company_type: data.companyType,
		planned_questions: Math.max(3, Math.min(15, data.plannedQuestions)),
		status: "in_progress",
		device_check: data.deviceCheck,
		model: DEFAULT_MODEL,
		model_version: INTERVIEW_MODEL_VERSION,
		started_at: (/* @__PURE__ */ new Date()).toISOString(),
		created_by: userId
	}).select("*").single();
	if (error) throw new Error(error.message);
	const ctx = await loadSessionContext(supabase, session.id);
	const q = await chatJson([{
		role: "system",
		content: INTERVIEWER_SYSTEM
	}, {
		role: "user",
		content: nextQuestionPrompt(ctx, [], 0)
	}]);
	await supabase.from("interview_turns").insert({
		session_id: session.id,
		turn_index: 0,
		kind: q.kind ?? "question",
		competency: q.competency ?? "General",
		question: q.question,
		question_rationale: q.rationale ?? "",
		expected_signals: q.expected_signals ?? [],
		is_follow_up: false,
		code_submission: q.starter_code ?? null,
		evaluation: q.test_cases ? { test_cases: q.test_cases } : {}
	});
	await supabase.from("audit_events").insert({
		actor_id: userId,
		actor_type: "agent",
		action: "interview.simulator.started",
		entity_type: "interview_session",
		entity_id: session.id,
		job_id: jobId,
		summary: `AI interview simulation started (${data.roundType}, ${data.difficulty})`,
		details: {
			device_check: data.deviceCheck,
			planned: session.planned_questions,
			job_version: jobVersion
		},
		model: DEFAULT_MODEL
	});
	return { sessionId: session.id };
});
var transcribeAnswer_createServerFn_handler = createServerRpc({
	id: "890b6985a0f8f202748f7fcb3ab47c5688d2bd70c71368d96c05a224c9886126",
	name: "transcribeAnswer",
	filename: "src/lib/interview.functions.ts"
}, (opts) => transcribeAnswer.__executeServer(opts));
var transcribeAnswer = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(transcribeAnswer_createServerFn_handler, async ({ data }) => {
	const bytes = decodeBase64(data.audioBase64);
	if (bytes.byteLength < 2048) return { text: "" };
	return { text: await transcribeWav(bytes) };
});
var analyzeFrames_createServerFn_handler = createServerRpc({
	id: "62fd57932299426428620da08d1345753e255db17a386b63e7355d412d9e2b73",
	name: "analyzeFrames",
	filename: "src/lib/interview.functions.ts"
}, (opts) => analyzeFrames.__executeServer(opts));
var analyzeFrames = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(analyzeFrames_createServerFn_handler, async ({ data, context }) => {
	const { supabase } = context;
	if (!data.frames.length) throw new Error("No frames captured.");
	const { data: session } = await supabase.from("interview_sessions").select("round_type").eq("id", data.sessionId).maybeSingle();
	const reading = await visionJson(VISION_SYSTEM, visionPrompt(session?.round_type ?? "technical"), data.frames.slice(0, 3));
	await supabase.from("interview_signals").insert({
		session_id: data.sessionId,
		turn_index: data.turnIndex,
		offset_ms: data.offsetMs,
		source: "vision",
		face: reading.face ?? {},
		body: reading.body ?? {},
		emotion: reading.emotion ?? {},
		notes: reading.notes ?? ""
	});
	return reading;
});
var submitAnswer_createServerFn_handler = createServerRpc({
	id: "8ab63f8c7ad7b6c5cbc1638767c518a46b72f5229345c810410a97461fc27e10",
	name: "submitAnswer",
	filename: "src/lib/interview.functions.ts"
}, (opts) => submitAnswer.__executeServer(opts));
var submitAnswer = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(submitAnswer_createServerFn_handler, async ({ data, context }) => {
	const { supabase, userId } = context;
	const ctx = await loadSessionContext(supabase, data.sessionId);
	const current = ctx.turns.find((t) => t.turn_index === data.turnIndex);
	if (!current) throw new Error("Question not found in this session.");
	const stats = speechStats(data.transcript, data.seconds);
	const observed = aggregateSignals(ctx.signals.filter((s) => s.turn_index === data.turnIndex));
	const priorTurns = ctx.turns.filter((t) => t.turn_index < data.turnIndex);
	const result = await chatJson([{
		role: "system",
		content: EVALUATOR_SYSTEM
	}, {
		role: "user",
		content: evaluationPrompt(ctx, priorTurns, current, data.transcript, stats, observed, data.code)
	}]);
	const scores = (result.scores ?? []).map((s) => ({
		...s,
		value: clampScore(s.value),
		confidence: clampScore(s.confidence),
		evidence: s.evidence ?? []
	}));
	const overall = clampScore(result.overall ?? (scores.length ? scores.reduce((a, s) => a + s.value, 0) / scores.length : 0));
	await supabase.from("interview_turns").update({
		answer_transcript: data.transcript,
		answer_seconds: Math.round(data.seconds),
		evaluation: result.evaluation,
		scores: {
			entries: scores,
			overall,
			speech: stats,
			voice: result.voice ?? {},
			observed
		},
		evidence: result.evaluation?.strengths ?? [],
		live_feedback: result.live_feedback ?? [],
		keywords: result.evaluation?.keywords ?? [],
		code_submission: data.code ?? current.code_submission ?? null,
		confidence: clampScore(result.evaluation?.correctness ?? overall),
		answered_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", current.id);
	if (result.voice && Object.keys(result.voice).length) await supabase.from("interview_signals").insert({
		session_id: data.sessionId,
		turn_index: data.turnIndex,
		offset_ms: Math.round(data.seconds * 1e3),
		source: "voice",
		voice: result.voice,
		notes: `Speech: ${stats.wpm} wpm · ${stats.fillers} fillers · ${stats.words} words`
	});
	const answered = priorTurns.length + 1;
	const planned = ctx.session.planned_questions ?? 6;
	let next = null;
	if (answered < planned) {
		const refreshed = await loadSessionContext(supabase, data.sessionId);
		next = await chatJson([{
			role: "system",
			content: INTERVIEWER_SYSTEM
		}, {
			role: "user",
			content: nextQuestionPrompt(refreshed, refreshed.turns, answered)
		}]);
		await supabase.from("interview_turns").insert({
			session_id: data.sessionId,
			turn_index: data.turnIndex + 1,
			kind: next.kind ?? "question",
			competency: next.competency ?? "General",
			question: next.question,
			question_rationale: next.rationale ?? "",
			expected_signals: next.expected_signals ?? [],
			is_follow_up: Boolean(next.is_follow_up),
			code_submission: next.starter_code ?? null,
			evaluation: next.test_cases ? { test_cases: next.test_cases } : {}
		});
	}
	await supabase.from("interview_sessions").update({
		live_scores: {
			entries: scores,
			overall,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		},
		overall_score: overall,
		duration_seconds: (ctx.session.duration_seconds ?? 0) + Math.round(data.seconds)
	}).eq("id", data.sessionId);
	await supabase.from("audit_events").insert({
		actor_id: userId,
		actor_type: "agent",
		action: "interview.simulator.answer_evaluated",
		entity_type: "interview_session",
		entity_id: data.sessionId,
		job_id: ctx.job?.id ?? null,
		summary: `Answer ${data.turnIndex + 1} evaluated — running score ${overall}/100`,
		details: {
			speech: stats,
			observed_frames: observed["frames"] ?? 0,
			live_feedback: result.live_feedback
		},
		model: DEFAULT_MODEL
	});
	return {
		evaluation: result.evaluation,
		live_feedback: result.live_feedback ?? [],
		scores,
		overall,
		next,
		finished: next === null
	};
});
var finalizeInterview_createServerFn_handler = createServerRpc({
	id: "f4b7424c0041682b1ff51e04486c2975e722e55d2bc2f9683781a44a19c214a2",
	name: "finalizeInterview",
	filename: "src/lib/interview.functions.ts"
}, (opts) => finalizeInterview.__executeServer(opts));
var finalizeInterview = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(finalizeInterview_createServerFn_handler, async ({ data, context }) => {
	const { supabase, userId } = context;
	const ctx = await loadSessionContext(supabase, data.sessionId);
	const answered = ctx.turns.filter((t) => t.answered_at);
	if (!answered.length) throw new Error("No answers recorded yet — complete at least one question.");
	const signals = aggregateSignals(ctx.signals);
	const scores = ctx.session.live_scores?.entries ?? [];
	const report = await chatJson([{
		role: "system",
		content: EVALUATOR_SYSTEM
	}, {
		role: "user",
		content: summaryPrompt(ctx, answered, signals, scores)
	}]);
	const decision = report.summary?.hiring_recommendation?.decision ?? "hold";
	const confidence = clampScore(report.summary?.hiring_recommendation?.confidence ?? 60);
	await supabase.from("interview_sessions").update({
		status: "completed",
		summary: report.summary,
		coach: report.coach,
		heatmap: report.heatmap ?? [],
		consistency: report.consistency ?? {},
		signal_summary: signals,
		recommendation: decision,
		recommendation_confidence: confidence,
		ended_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", data.sessionId);
	await supabase.from("audit_events").insert({
		actor_id: userId,
		actor_type: "agent",
		action: "interview.simulator.report_generated",
		entity_type: "interview_session",
		entity_id: data.sessionId,
		job_id: ctx.job?.id ?? null,
		summary: `Interview report generated — ${decision} (${confidence}% confidence)`,
		details: {
			questions: answered.length,
			overall: ctx.session.overall_score,
			consistency: report.consistency,
			model_version: INTERVIEW_MODEL_VERSION
		},
		model: DEFAULT_MODEL
	});
	return {
		ok: true,
		decision,
		confidence
	};
});
var interviewCopilot_createServerFn_handler = createServerRpc({
	id: "91314314e74818305605025d044b5e9f076b9129a310f134ca9fe666b4324d9e",
	name: "interviewCopilot",
	filename: "src/lib/interview.functions.ts"
}, (opts) => interviewCopilot.__executeServer(opts));
var interviewCopilot = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(interviewCopilot_createServerFn_handler, async ({ data, context }) => {
	const ctx = await loadSessionContext(context.supabase, data.sessionId);
	return chatJson([{
		role: "system",
		content: INTERVIEWER_SYSTEM
	}, {
		role: "user",
		content: copilotPrompt(ctx, ctx.turns)
	}]);
});
var addInterviewNote_createServerFn_handler = createServerRpc({
	id: "67b54938565dc6df870efcb5ffe9aa3ef555ce4a309802a75c0897a449d649cc",
	name: "addInterviewNote",
	filename: "src/lib/interview.functions.ts"
}, (opts) => addInterviewNote.__executeServer(opts));
var addInterviewNote = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(addInterviewNote_createServerFn_handler, async ({ data, context }) => {
	const { supabase, userId } = context;
	const { error } = await supabase.from("interview_notes").insert({
		session_id: data.sessionId,
		turn_index: data.turnIndex ?? null,
		body: data.body.slice(0, 4e3),
		author_id: userId
	});
	if (error) throw new Error(error.message);
	await supabase.from("audit_events").insert({
		actor_id: userId,
		actor_type: "human",
		action: "interview.simulator.note_added",
		entity_type: "interview_session",
		entity_id: data.sessionId,
		summary: "Recruiter added a live interview note",
		details: { turn_index: data.turnIndex ?? null }
	});
	return { ok: true };
});
//#endregion
export { addInterviewNote_createServerFn_handler, analyzeFrames_createServerFn_handler, finalizeInterview_createServerFn_handler, interviewCopilot_createServerFn_handler, startInterviewSession_createServerFn_handler, submitAnswer_createServerFn_handler, transcribeAnswer_createServerFn_handler };
