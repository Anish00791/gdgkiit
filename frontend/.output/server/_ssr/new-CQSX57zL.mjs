import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as Route$2 } from "./router-Bf-IeJqy.mjs";
import { i as PageHeader } from "./ui-kit-8AXO-XKI.mjs";
import { R as Mic, S as ShieldCheck, _t as Camera, b as Signal, dt as CircleCheck, g as Sun, lt as CircleX, q as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { l as ROUND_LABEL } from "./interview-CUYuDPD8.mjs";
import { l as WaveMeter, t as Button } from "./button-ZZCqcWR4.mjs";
import { d as startInterviewSession, f as stopStream, l as networkQuality, s as frameBrightness, t as VoiceRecorder, u as requestMedia } from "./media-c0PLGEh6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/new-CQSX57zL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DeviceCheck() {
	const search = Route$2.useSearch();
	const navigate = useNavigate();
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const recorderRef = (0, import_react.useRef)(null);
	const [camera, setCamera] = (0, import_react.useState)(false);
	const [microphone, setMicrophone] = (0, import_react.useState)(false);
	const [level, setLevel] = (0, import_react.useState)(0);
	const [peak, setPeak] = (0, import_react.useState)(0);
	const [lighting, setLighting] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const [starting, setStarting] = (0, import_react.useState)(false);
	const network = typeof navigator === "undefined" ? "unknown" : networkQuality();
	const start = useServerFn(startInterviewSession);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let interval;
		(async () => {
			try {
				const stream = await requestMedia();
				if (cancelled) {
					stopStream(stream);
					return;
				}
				streamRef.current = stream;
				setCamera(stream.getVideoTracks().length > 0);
				setMicrophone(stream.getAudioTracks().length > 0);
				if (videoRef.current) {
					videoRef.current.srcObject = stream;
					await videoRef.current.play().catch(() => void 0);
				}
				const rec = new VoiceRecorder();
				rec.start(stream, (l) => {
					setLevel(l);
					setPeak((p) => Math.max(p, l));
				});
				recorderRef.current = rec;
				interval = setInterval(() => {
					if (videoRef.current) setLighting(frameBrightness(videoRef.current));
				}, 900);
			} catch {
				setError("We could not access your camera and microphone. Grant permission and reload this page.");
			}
		})();
		return () => {
			cancelled = true;
			if (interval) clearInterval(interval);
			recorderRef.current?.stop().catch(() => void 0);
			stopStream(streamRef.current);
			streamRef.current = null;
		};
	}, []);
	const lightingOk = lighting >= 22;
	const micOk = peak >= 8;
	const ready = camera && microphone && lightingOk;
	async function beginInterview() {
		setStarting(true);
		try {
			const { sessionId } = await start({ data: {
				candidateId: search.candidateId,
				applicationId: search.applicationId ?? null,
				roundType: search.roundType,
				difficulty: search.difficulty,
				companyType: search.companyType,
				plannedQuestions: search.planned,
				deviceCheck: {
					camera,
					microphone,
					micPeak: peak,
					lighting,
					network,
					checkedAt: (/* @__PURE__ */ new Date()).toISOString()
				}
			} });
			toast.success("Interview room ready");
			navigate({
				to: "/simulator/$sessionId",
				params: { sessionId }
			});
		} catch (e) {
			toast.error(e?.message ?? "Could not start the interview.");
			setStarting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				eyebrow: "Pre-flight",
				title: "Device & environment check",
				description: `${ROUND_LABEL[search.roundType] ?? search.roundType} · ${search.difficulty} difficulty · ${search.planned} adaptive questions. Nothing is recorded until you start the interview.`
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "panel border-destructive/30 p-5 text-sm text-destructive",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[1.4fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] text-white/80 backdrop-blur",
								children: "Preview only — not recording"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-4 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckRow, {
							ok: camera,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4" }),
							label: "Camera",
							detail: camera ? "Connected" : "Not detected"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckRow, {
							ok: microphone,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" }),
							label: "Microphone",
							detail: micOk ? "Voice detected" : "Say a few words to test"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border/60 bg-card/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-[11px] text-muted-foreground",
								children: "Input level"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveMeter, {
								level,
								active: microphone
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckRow, {
							ok: lightingOk,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }),
							label: "Lighting",
							detail: `${lighting}% brightness${lightingOk ? "" : " — move to a brighter spot"}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckRow, {
							ok: true,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Signal, { className: "size-4" }),
							label: "Network",
							detail: network
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border/60 bg-card/40 p-3 text-[11px] leading-relaxed text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mb-1 size-3.5 text-primary" }), "Audio is transcribed and webcam frames are analysed for engagement signals only. Assessments never consider appearance, age, gender or any protected attribute, and every score is written to the audit trail."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "w-full gap-2",
							disabled: !ready || starting,
							onClick: () => void beginInterview(),
							children: [starting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, starting ? "Preparing your first question…" : "Start AI interview"]
						})
					]
				})]
			})
		]
	});
}
function CheckRow({ ok, icon, label, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-8 place-items-center rounded-lg bg-muted text-muted-foreground",
				children: icon
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-muted-foreground",
				children: detail
			})] })]
		}), ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 text-muted-foreground" })]
	});
}
//#endregion
export { DeviceCheck as component };
