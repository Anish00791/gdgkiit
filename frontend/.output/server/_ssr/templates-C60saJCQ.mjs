//#region node_modules/.nitro/vite/services/ssr/assets/templates-C60saJCQ.js
/**
* Reusable email templates with {{variable}} placeholders.
* Rendering is deterministic and shared by the template editor and the email queue.
*/
var TEMPLATE_VARIABLES = [
	{
		key: "candidate_name",
		label: "Candidate name"
	},
	{
		key: "candidate_first_name",
		label: "Candidate first name"
	},
	{
		key: "job_title",
		label: "Job title"
	},
	{
		key: "department",
		label: "Department"
	},
	{
		key: "location",
		label: "Location"
	},
	{
		key: "stage",
		label: "Current stage"
	},
	{
		key: "match_score",
		label: "Match score"
	},
	{
		key: "interview_round",
		label: "Interview round"
	},
	{
		key: "interview_date",
		label: "Interview date/time"
	},
	{
		key: "meeting_link",
		label: "Meeting link"
	},
	{
		key: "salary",
		label: "Offer salary"
	},
	{
		key: "start_date",
		label: "Start date"
	},
	{
		key: "recruiter_name",
		label: "Recruiter name"
	},
	{
		key: "company",
		label: "Company"
	}
];
var TOKEN = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;
/** Replaces every {{token}} with its value; unknown tokens are left visibly unresolved. */
function renderTemplate(text, vars) {
	return String(text ?? "").replace(TOKEN, (_m, key) => {
		const value = vars[key];
		return value != null && value !== "" ? value : `[${key}]`;
	});
}
/** Every distinct placeholder used in a template body/subject. */
function usedVariables(...parts) {
	const found = /* @__PURE__ */ new Set();
	for (const part of parts) for (const m of String(part ?? "").matchAll(TOKEN)) found.add(m[1]);
	return [...found];
}
/** Placeholders that will not resolve with the supplied values. */
function unresolvedVariables(vars, ...parts) {
	return usedVariables(...parts).filter((k) => !vars[k]);
}
var EMAIL_KINDS = [
	["interview_invite", "Interview invite"],
	["rejection", "Rejection"],
	["offer", "Offer"],
	["update", "Status update"],
	["reference_request", "Reference request"]
];
/** Builds the variable bag for an application-linked email. */
function varsForApplication(app, extra = {}) {
	const cand = app?.candidate ?? {};
	const job = app?.job ?? {};
	const name = String(cand.full_name ?? "");
	return {
		candidate_name: name,
		candidate_first_name: name.split(" ")[0] ?? name,
		job_title: String(job.title ?? ""),
		department: String(job.department ?? ""),
		location: String(job.location ?? ""),
		stage: String(app?.stage ?? ""),
		match_score: app?.match_score != null ? `${app.match_score}/100` : "",
		company: "HireFlow",
		...extra
	};
}
//#endregion
export { usedVariables as a, unresolvedVariables as i, TEMPLATE_VARIABLES as n, varsForApplication as o, renderTemplate as r, EMAIL_KINDS as t };
