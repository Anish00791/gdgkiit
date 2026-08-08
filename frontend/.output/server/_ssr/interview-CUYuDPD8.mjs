//#region node_modules/.nitro/vite/services/ssr/assets/interview-CUYuDPD8.js
/**
* AI Interview Simulator — shared constants and types (client-safe).
*/
var INTERVIEW_MODEL_VERSION = "hireflow-interview-1.0";
var ROUND_TYPES = [
	"technical",
	"system_design",
	"behavioral",
	"coding",
	"mixed"
];
var ROUND_LABEL = {
	technical: "Technical deep dive",
	system_design: "System design",
	behavioral: "Behavioral / STAR",
	coding: "Live coding",
	mixed: "Mixed panel"
};
var DIFFICULTIES = [
	"warmup",
	"standard",
	"hard",
	"principal"
];
var COMPANY_TYPES = [
	"product",
	"startup",
	"enterprise",
	"consulting",
	"research"
];
/** Continuously updated interview scorecard. */
var SCORE_KEYS = [
	"Technical Knowledge",
	"Communication",
	"Confidence",
	"Leadership",
	"Problem Solving",
	"Critical Thinking",
	"Adaptability",
	"Creativity",
	"Professionalism",
	"Culture Fit"
];
var VOICE_KEYS = [
	"Confidence",
	"Speech Clarity",
	"Pronunciation",
	"Fluency",
	"Speaking Speed",
	"Fillers",
	"Pauses",
	"Hesitation",
	"Vocabulary",
	"Grammar",
	"Energy",
	"Professional Tone"
];
var FACE_KEYS = [
	"Eye Contact",
	"Attention",
	"Smile",
	"Stress Level",
	"Confidence",
	"Head Movement",
	"Engagement",
	"Looking Away",
	"Distraction",
	"Professionalism"
];
var BODY_KEYS = [
	"Posture",
	"Hand Movement",
	"Body Stability",
	"Nervousness",
	"Confidence",
	"Movement"
];
var EMOTION_KEYS = [
	"happy",
	"confident",
	"neutral",
	"stressed",
	"confused",
	"excited",
	"anxious",
	"frustrated"
];
/** Higher value = worse, so charts and tones invert these. */
var NEGATIVE_METRICS = /* @__PURE__ */ new Set([
	"Fillers",
	"Pauses",
	"Hesitation",
	"Stress Level",
	"Looking Away",
	"Distraction",
	"Nervousness",
	"Head Movement",
	"Movement"
]);
var RECOMMENDATION_LABEL = {
	strong_hire: "Strong hire",
	hire: "Hire",
	hold: "Hold",
	reject: "Reject"
};
var clampScore = (n) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
/** Naive on-device speech metrics used to ground the model's voice analysis. */
function speechStats(transcript, seconds) {
	const words = transcript.trim().split(/\s+/).filter(Boolean);
	const fillers = (transcript.toLowerCase().match(/\b(um+|uh+|like|you know|basically|actually|i mean|sort of|kind of)\b/g) ?? []).length;
	const wpm = seconds > 0 ? Math.round(words.length / seconds * 60) : 0;
	const sentences = transcript.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
	const unique = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z0-9']/g, ""))).size;
	return {
		words: words.length,
		seconds,
		wpm,
		fillers,
		filler_rate: words.length ? Math.round(fillers / words.length * 1e3) / 10 : 0,
		sentences,
		avg_sentence_words: sentences ? Math.round(words.length / sentences) : words.length,
		lexical_diversity: words.length ? Math.round(unique / words.length * 100) : 0
	};
}
//#endregion
export { FACE_KEYS as a, RECOMMENDATION_LABEL as c, SCORE_KEYS as d, VOICE_KEYS as f, EMOTION_KEYS as i, ROUND_LABEL as l, speechStats as m, COMPANY_TYPES as n, INTERVIEW_MODEL_VERSION as o, clampScore as p, DIFFICULTIES as r, NEGATIVE_METRICS as s, BODY_KEYS as t, ROUND_TYPES as u };
