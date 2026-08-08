import { i as chatJson, n as DEFAULT_MODEL } from "./ai-gateway.server-ClTUOcmP.mjs";
import { n as createServerFn } from "./server-C8CkcTPM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DEQn9RB-.mjs";
import { t as createServerRpc } from "./createServerRpc-CVh6JnVD.mjs";
import { n as PREDICTION_KEYS, r as TWIN_MODEL_VERSION, t as DNA_DIMENSIONS } from "./twin-Am3crki7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/twin.functions-qRJHhUpc.js
/**
* Digital Twin prompt construction — server-only helpers.
*/
var SYSTEM = `You are HireFlow's Digital Twin inference engine — a calibrated hiring-outcome model.
You forecast the future performance of a candidate from the workspace evidence supplied.

HARD RULES
- Use ONLY the supplied evidence. Never infer from name, gender, age, nationality, ethnicity, marital status, photo or university prestige, and never cite them.
- Every number is a calibrated 0-100 integer. Be honest: sparse evidence means lower confidence, not lower scores.
- Cite concrete evidence strings taken from the supplied data (e.g. "screening score 78/100", "resume: led migration to Kubernetes").
- Burnout Risk and every risk factor are RISK scores: higher = worse.
- Return ONLY JSON matching the requested schema. No markdown, no commentary.`;
function schemaBrief() {
	return `{
 "dna":[{"dimension":one of ${JSON.stringify(DNA_DIMENSIONS)},"score":0-100,"confidence":0-100,"rationale":"1 sentence","evidence":["..."]}] (all 10, in that order),
 "predictions":[{"key":one of ${JSON.stringify(PREDICTION_KEYS)},"value":0-100,"confidence":0-100,"reasoning":"2 sentences","evidence":["2-4 evidence strings"],"features":[{"name":"...","weight":0-1,"direction":"positive"|"negative"}],"decision_path":["3-5 short inference steps"]}] (all 15),
 "promotion_path":[{"role":"...","eta_years":number,"probability":0-100,"rationale":"1 sentence"}] (3-4 steps beyond the current role),
 "trajectory":[{"stage":"education"|"internship"|"current"|"next"|"promotion"|"leadership","label":"...","period":"...","explanation":"why this transition happens"}],
 "skill_evolution":[{"skill":"...","now":0-100,"projected":0-100,"horizon_months":number,"rationale":"..."}] (5-7 real skills from the evidence),
 "retention":{"six_months":0-100,"one_year":0-100,"two_years":0-100,"drivers":[{"factor":"Salary"|"Career Growth"|"Work Culture"|"Learning"|"Manager"|"Work-life balance","impact":-100..100,"note":"..."}] (all six)},
 "burnout":{"risk":0-100,"mental_workload":0-100,"context_switching":0-100,"stress":0-100,"level":"low"|"moderate"|"elevated"|"high","recovery":["3 actions"]},
 "team_chemistry":{"best_match":"team or person from the supplied workspace context","compatibility":0-100,"reasons":[{"factor":"Communication"|"Technical overlap"|"Personality"|"Working style","score":0-100,"note":"..."}]},
 "salary":{"market_value":number,"expected":number,"budget":number,"currency":"USD","satisfaction":0-100,"negotiation_difficulty":"low"|"medium"|"high","acceptance_probability":0-100,"note":"..."},
 "risk":[{"factor":"Resume Fraud Risk"|"Employment Gap Risk"|"Skill Inflation"|"Fake Certificate Risk"|"Project Authenticity","score":0-100,"level":"low"|"medium"|"high","note":"..."}] (all five),
 "recruiter_summary":"5-7 sentences ending with a recommended hiring priority",
 "overall_confidence":0-100,
 "reliability":"low"|"medium"|"high"
}`;
}
function evidenceBlock(ctx, scenario) {
	const c = ctx.candidate;
	const apps = ctx.applications ?? [];
	const interviews = ctx.interviews ?? [];
	const emails = ctx.emails ?? [];
	const links = c.links ?? {};
	return `CANDIDATE
Headline: ${c.headline ?? "n/a"}
Experience: ${c.years_experience} years
Location: ${c.location ?? "n/a"}
Skills: ${(c.skills ?? []).join(", ") || "none parsed"}
Education: ${JSON.stringify(c.education ?? [])}
Work history: ${JSON.stringify(c.work_history ?? [])}
Public profiles (GitHub / portfolio / LinkedIn signals): ${JSON.stringify(links)}
Resume excerpt: ${String(c.resume_text ?? "").slice(0, 7e3)}

APPLICATIONS & SCREENING (deterministic + AI scores already recorded in this workspace)
${apps.length ? apps.map((a) => `- ${a.job?.title ?? "role"} (${a.job?.seniority ?? "n/a"}) · stage ${a.stage} · status ${a.status} · score ${a.match_score ?? "n/a"}/100 · rec ${a.ai_recommendation ?? "n/a"} · matched [${(a.matched_skills ?? []).join(", ")}] · missing [${(a.missing_skills ?? []).join(", ")}] · summary: ${String(a.ai_summary ?? "").slice(0, 600)}`).join("\n") : "- none yet"}

INTERVIEWS & FEEDBACK
${interviews.length ? interviews.map((i) => `- Round ${i.round_number} ${i.round_name} · status ${i.status} · rating ${i.feedback_rating ?? "n/a"}/5 · notes: ${String(i.feedback_notes ?? "").slice(0, 500)} · summary: ${String(i.feedback_summary ?? "").slice(0, 400)}`).join("\n") : "- none yet"}

COMMUNICATION QUALITY SIGNALS (recruiter correspondence to date)
${emails.length ? emails.map((e) => `- ${e.kind} · ${e.status} · "${String(e.subject ?? "").slice(0, 120)}"`).join("\n") : "- none yet"}

OFFERS
${(ctx.offers ?? []).length ? (ctx.offers ?? []).map((o) => `- ${o.currency} ${o.salary ?? "n/a"} · status ${o.status} · level ${o.current_level}/${o.total_levels}`).join("\n") : "- none yet"}

HISTORICAL HIRING BENCHMARKS (this workspace)
Screened candidates: ${ctx.benchmarks.total} · median screening score: ${ctx.benchmarks.median} · advance rate: ${ctx.benchmarks.advanceRate}% · hired/offer-approved: ${ctx.benchmarks.offers}
Open roles the twin can be matched against: ${ctx.benchmarks.jobTitles.join(", ") || "none"}
Existing team (for chemistry): ${ctx.team.join(", ") || "no profiles"}

${scenario && Object.keys(scenario).length ? `WHAT-IF SIMULATION OVERRIDES — re-forecast as if these were true of the candidate, and say so in the reasoning:
${Object.entries(scenario).map(([k, v]) => `- ${k.replace(/_/g, " ")}: ${v}`).join("\n")}` : "No simulation overrides — this is the baseline twin."}`;
}
/**
* AI Hiring Digital Twin — server function boundary.
*
* Every twin is generated from real workspace evidence (resume, applications,
* screening breakdowns, interviews, feedback, communication, offers) and
* persisted immutably so every prediction stays reproducible and auditable.
*/
var generateDigitalTwin_createServerFn_handler = createServerRpc({
	id: "d7f84ddc9e45f30f3edebec8477cf6a7496fd2ed02f3e66ca409a4f2d13b79fc",
	name: "generateDigitalTwin",
	filename: "src/lib/twin.functions.ts"
}, (opts) => generateDigitalTwin.__executeServer(opts));
var generateDigitalTwin = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(generateDigitalTwin_createServerFn_handler, async ({ data, context }) => {
	const { supabase, userId } = context;
	const { data: candidate, error: cErr } = await supabase.from("candidates").select("*").eq("id", data.candidateId).maybeSingle();
	if (cErr) throw new Error(cErr.message);
	if (!candidate) throw new Error("Candidate not found.");
	const [{ data: applications }, { data: allScores }, { data: profiles }, { data: jobs }, { data: offers }] = await Promise.all([
		supabase.from("applications").select("*, job:jobs(id,title,seniority,department,location,salary_min,salary_max)").eq("candidate_id", data.candidateId).order("created_at", { ascending: false }),
		supabase.from("applications").select("match_score, status"),
		supabase.from("profiles").select("full_name, title").limit(25),
		supabase.from("jobs").select("title").eq("status", "open").limit(20),
		supabase.from("offers").select("salary, currency, status, current_level, total_levels").limit(20)
	]);
	const appIds = (applications ?? []).map((a) => a.id);
	const [{ data: interviews }, { data: emails }] = await Promise.all([appIds.length ? supabase.from("interviews").select("*").in("application_id", appIds).order("round_number") : Promise.resolve({ data: [] }), appIds.length ? supabase.from("emails").select("kind,status,subject").in("application_id", appIds) : Promise.resolve({ data: [] })]);
	const scores = (allScores ?? []).map((a) => Number(a.match_score)).filter((n) => !Number.isNaN(n));
	scores.sort((a, b) => a - b);
	const median = scores.length ? Math.round(scores[Math.floor(scores.length / 2)]) : 0;
	const advanced = (allScores ?? []).filter((a) => a.status === "approved").length;
	const ctx = {
		candidate,
		applications: applications ?? [],
		interviews: interviews ?? [],
		emails: emails ?? [],
		offers: offers ?? [],
		team: (profiles ?? []).map((p) => `${p.full_name ?? "teammate"}${p.title ? ` (${p.title})` : ""}`),
		benchmarks: {
			total: scores.length,
			median,
			advanceRate: allScores?.length ? Math.round(advanced / allScores.length * 100) : 0,
			offers: (offers ?? []).length,
			jobTitles: (jobs ?? []).map((j) => j.title)
		}
	};
	const payload = await chatJson([{
		role: "system",
		content: SYSTEM
	}, {
		role: "user",
		content: `${evidenceBlock(ctx, data.scenario)}

Return ONLY JSON with exactly this shape:
${schemaBrief()}`
	}]);
	const latestApp = (applications ?? [])[0] ?? null;
	const { data: prev } = await supabase.from("candidate_twins").select("version").eq("candidate_id", data.candidateId).order("version", { ascending: false }).limit(1).maybeSingle();
	const row = {
		candidate_id: data.candidateId,
		application_id: latestApp?.id ?? null,
		job_id: latestApp?.job?.id ?? null,
		version: Number(prev?.version ?? 0) + 1,
		model: DEFAULT_MODEL,
		scenario: data.scenario ?? {},
		inputs: {
			model_version: TWIN_MODEL_VERSION,
			applications: (applications ?? []).length,
			interviews: (interviews ?? []).length,
			emails: (emails ?? []).length,
			resume_chars: String(candidate.resume_text ?? "").length,
			skills: (candidate.skills ?? []).length,
			benchmarks: ctx.benchmarks,
			links: candidate.links ?? {}
		},
		dna: payload.dna ?? [],
		predictions: payload.predictions ?? [],
		promotion_path: payload.promotion_path ?? [],
		trajectory: payload.trajectory ?? [],
		skill_evolution: payload.skill_evolution ?? [],
		retention: payload.retention ?? {},
		burnout: payload.burnout ?? {},
		team_chemistry: payload.team_chemistry ?? {},
		salary: payload.salary ?? {},
		risk: payload.risk ?? [],
		recruiter_summary: payload.recruiter_summary ?? "",
		overall_confidence: Math.max(0, Math.min(100, Number(payload.overall_confidence) || 0)),
		reliability: payload.reliability ?? "medium",
		is_simulation: Boolean(data.simulation),
		created_by: userId
	};
	const { data: inserted, error: insErr } = await supabase.from("candidate_twins").insert(row).select().single();
	if (insErr) throw new Error(insErr.message);
	await supabase.from("audit_events").insert({
		actor_id: userId,
		actor_type: "agent",
		action: data.simulation ? "twin.simulate" : "twin.generate",
		entity_type: "candidate_twin",
		entity_id: inserted.id,
		job_id: latestApp?.job?.id ?? null,
		summary: data.simulation ? `Digital Twin what-if simulation v${row.version} run for ${candidate.full_name}.` : `Digital Twin v${row.version} generated for ${candidate.full_name} at ${row.overall_confidence}% confidence (${row.reliability} reliability).`,
		details: {
			model_version: TWIN_MODEL_VERSION,
			version: row.version,
			scenario: data.scenario ?? {},
			evidence: ctx.benchmarks
		},
		model: DEFAULT_MODEL
	});
	return inserted;
});
//#endregion
export { generateDigitalTwin_createServerFn_handler };
