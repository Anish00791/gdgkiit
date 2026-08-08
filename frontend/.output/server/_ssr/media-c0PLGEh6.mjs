import { n as createServerFn } from "./server-C8CkcTPM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DEQn9RB-.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BJD7MP_a.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-c0PLGEh6.js
/**
* AI Interview Simulator — server function boundary.
*
* Every question, evaluation, multimodal reading and final recommendation is
* produced from real evidence (job description version, resume, screening
* result, live transcript, webcam signals) and persisted so the whole
* interview stays replayable and auditable.
*/
var startInterviewSession = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("47e9c2d7ed69a2213d15a75ea704bd8cb3888b77a924a571ac55eec1e842a846"));
var transcribeAnswer = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("890b6985a0f8f202748f7fcb3ab47c5688d2bd70c71368d96c05a224c9886126"));
var analyzeFrames = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("62fd57932299426428620da08d1345753e255db17a386b63e7355d412d9e2b73"));
var submitAnswer = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("8ab63f8c7ad7b6c5cbc1638767c518a46b72f5229345c810410a97461fc27e10"));
var finalizeInterview = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("f4b7424c0041682b1ff51e04486c2975e722e55d2bc2f9683781a44a19c214a2"));
var interviewCopilot = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("91314314e74818305605025d044b5e9f076b9129a310f134ca9fe666b4324d9e"));
var addInterviewNote = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("67b54938565dc6df870efcb5ffe9aa3ef555ce4a309802a75c0897a449d649cc"));
async function requestMedia() {
	return navigator.mediaDevices.getUserMedia({
		video: {
			width: 1280,
			height: 720,
			facingMode: "user"
		},
		audio: {
			echoCancellation: true,
			noiseSuppression: true,
			autoGainControl: true
		}
	});
}
function stopStream(stream) {
	stream?.getTracks().forEach((t) => t.stop());
}
/** Grabs a JPEG data URL from a live <video>. */
function captureFrame(video, quality = .6) {
	if (!video.videoWidth) return null;
	const canvas = document.createElement("canvas");
	const scale = 480 / video.videoWidth;
	canvas.width = 480;
	canvas.height = Math.round(video.videoHeight * scale);
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL("image/jpeg", quality);
}
/** Average luminance 0-100 of the current frame — used by the device check. */
function frameBrightness(video) {
	if (!video.videoWidth) return 0;
	const canvas = document.createElement("canvas");
	canvas.width = 64;
	canvas.height = 48;
	const ctx = canvas.getContext("2d");
	if (!ctx) return 0;
	ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
	const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
	let total = 0;
	for (let i = 0; i < data.length; i += 4) total += .299 * data[i] + .587 * data[i + 1] + .114 * data[i + 2];
	return Math.round(total / (data.length / 4) / 255 * 100);
}
function encodeWav(chunks, sampleRate, target = 16e3) {
	const length = chunks.reduce((a, c) => a + c.length, 0);
	const merged = new Float32Array(length);
	let o = 0;
	for (const c of chunks) {
		merged.set(c, o);
		o += c.length;
	}
	const ratio = sampleRate / target;
	const outLength = Math.floor(length / ratio);
	const out = new Int16Array(outLength);
	for (let i = 0; i < outLength; i++) {
		const s = Math.max(-1, Math.min(1, merged[Math.floor(i * ratio)] ?? 0));
		out[i] = s < 0 ? s * 32768 : s * 32767;
	}
	const buffer = /* @__PURE__ */ new ArrayBuffer(44 + out.length * 2);
	const view = new DataView(buffer);
	const writeStr = (off, s) => {
		for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + out.length * 2, true);
	writeStr(8, "WAVEfmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, target, true);
	view.setUint32(28, target * 2, true);
	view.setUint16(32, 2, true);
	view.setUint16(34, 16, true);
	writeStr(36, "data");
	view.setUint32(40, out.length * 2, true);
	new Int16Array(buffer, 44).set(out);
	return new Blob([buffer], { type: "audio/wav" });
}
function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read the recording."));
		reader.readAsDataURL(blob);
	});
}
/** PCM recorder producing a complete WAV per answer, with a live level meter. */
var VoiceRecorder = class {
	ctx = null;
	source = null;
	processor = null;
	analyser = null;
	chunks = [];
	startedAt = 0;
	level = 0;
	start(stream, onLevel) {
		const Ctor = window.AudioContext ?? window.webkitAudioContext;
		this.ctx = new Ctor();
		this.source = this.ctx.createMediaStreamSource(stream);
		this.analyser = this.ctx.createAnalyser();
		this.analyser.fftSize = 512;
		this.processor = this.ctx.createScriptProcessor(4096, 1, 1);
		this.chunks = [];
		this.startedAt = Date.now();
		const buf = new Uint8Array(this.analyser.frequencyBinCount);
		this.processor.onaudioprocess = (e) => {
			this.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
			this.analyser?.getByteFrequencyData(buf);
			const avg = buf.reduce((a, b) => a + b, 0) / buf.length;
			this.level = Math.min(100, Math.round(avg / 160 * 100));
			onLevel?.(this.level);
		};
		this.source.connect(this.analyser);
		this.source.connect(this.processor);
		this.processor.connect(this.ctx.destination);
	}
	get seconds() {
		return this.startedAt ? (Date.now() - this.startedAt) / 1e3 : 0;
	}
	async stop() {
		const seconds = this.seconds;
		const rate = this.ctx?.sampleRate ?? 48e3;
		this.processor?.disconnect();
		this.source?.disconnect();
		this.analyser?.disconnect();
		await this.ctx?.close().catch(() => void 0);
		this.ctx = null;
		this.processor = null;
		this.source = null;
		const blob = encodeWav(this.chunks, rate);
		this.chunks = [];
		this.startedAt = 0;
		return {
			blob,
			seconds
		};
	}
};
function networkQuality() {
	const c = navigator.connection;
	if (!c) return "unknown";
	return `${c.effectiveType ?? "unknown"}${c.downlink ? ` · ${c.downlink} Mbps` : ""}`;
}
//#endregion
export { captureFrame as a, interviewCopilot as c, startInterviewSession as d, stopStream as f, blobToBase64 as i, networkQuality as l, transcribeAnswer as m, addInterviewNote as n, finalizeInterview as o, submitAnswer as p, analyzeFrames as r, frameBrightness as s, VoiceRecorder as t, requestMedia as u };
