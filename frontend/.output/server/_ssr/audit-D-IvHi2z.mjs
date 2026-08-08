import { t as supabase } from "./client-CFjc3-zE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audit-D-IvHi2z.js
/** Records a human action in the immutable audit trail. Never throws into the UI. */
async function recordAudit(input) {
	try {
		const { data } = await supabase.auth.getUser();
		await supabase.from("audit_events").insert({
			actor_id: data.user?.id ?? null,
			actor_type: input.actor_type ?? "human",
			action: input.action,
			entity_type: input.entity_type,
			entity_id: input.entity_id ?? null,
			job_id: input.job_id ?? null,
			summary: input.summary,
			details: input.details ?? {}
		});
	} catch (error) {
		console.error("[audit] failed to record event", error);
	}
}
function errorMessage(error, fallback = "Something went wrong.") {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return fallback;
}
//#endregion
export { recordAudit as n, errorMessage as t };
