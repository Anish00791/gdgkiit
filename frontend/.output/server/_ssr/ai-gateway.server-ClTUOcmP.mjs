import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-gateway.server-ClTUOcmP.js
/**
* Thin server-only wrapper over the Lovable AI Gateway.
* Used by every agent step (screening, question generation, drafting, copilot).
*/
var GATEWAY = "https://ai.gateway.lovable.dev/v1";
var DEFAULT_MODEL = "google/gemini-3.6-flash";
var EMBEDDING_MODEL = "google/gemini-embedding-001";
var AiGatewayError = class extends Error {
	status;
	constructor(status, message) {
		super(message);
		this.status = status;
		this.name = "AiGatewayError";
	}
};
function apiKey() {
	const key = processModule.env["LOVABLE_API_KEY"];
	if (!key) throw new AiGatewayError(500, "AI is not configured (missing gateway key).");
	return key;
}
function friendly(status, body) {
	if (status === 429) return "AI rate limit reached. Please retry in a few seconds.";
	if (status === 402) return "AI credits exhausted. Add credits to continue using AI features.";
	return `AI request failed (${status}): ${body.slice(0, 400)}`;
}
async function chat(messages, opts = {}) {
	const res = await fetch(`${GATEWAY}/chat/completions`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"Lovable-API-Key": apiKey()
		},
		body: JSON.stringify({
			model: opts.model ?? "google/gemini-3.6-flash",
			messages,
			...opts.temperature !== void 0 ? { temperature: opts.temperature } : {},
			...opts.json ? { response_format: { type: "json_object" } } : {}
		})
	});
	if (!res.ok) {
		const body = await res.text();
		console.error(`[ai-gateway] ${res.status} ${body}`);
		throw new AiGatewayError(res.status, friendly(res.status, body));
	}
	return (await res.json()).choices?.[0]?.message?.content ?? "";
}
/** Chat call that must return JSON. Tolerates fenced/partial output. */
async function chatJson(messages, model) {
	return parseLooseJson(await chat(messages, model ? {
		json: true,
		model
	} : { json: true }));
}
function parseLooseJson(raw) {
	const cleaned = raw.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
	try {
		return JSON.parse(cleaned);
	} catch {
		const start = cleaned.search(/[[{]/);
		const end = Math.max(cleaned.lastIndexOf("}"), cleaned.lastIndexOf("]"));
		if (start !== -1 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
		throw new AiGatewayError(502, "The AI returned an unreadable response. Please retry.");
	}
}
async function embed(text) {
	const res = await fetch(`${GATEWAY}/embeddings`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"Lovable-API-Key": apiKey()
		},
		body: JSON.stringify({
			model: EMBEDDING_MODEL,
			input: text.slice(0, 8e3),
			encoding_format: "float"
		})
	});
	if (!res.ok) {
		const body = await res.text();
		console.error(`[ai-gateway:embed] ${res.status} ${body}`);
		throw new AiGatewayError(res.status, friendly(res.status, body));
	}
	return (await res.json()).data?.[0]?.embedding ?? [];
}
function cosine(a, b) {
	const n = Math.min(a.length, b.length);
	let dot = 0;
	let na = 0;
	let nb = 0;
	for (let i = 0; i < n; i++) {
		dot += a[i] * b[i];
		na += a[i] * a[i];
		nb += b[i] * b[i];
	}
	if (na === 0 || nb === 0) return 0;
	return dot / (Math.sqrt(na) * Math.sqrt(nb));
}
//#endregion
export { cosine as a, chatJson as i, DEFAULT_MODEL as n, embed as o, chat as r, parseLooseJson as s, AiGatewayError as t };
