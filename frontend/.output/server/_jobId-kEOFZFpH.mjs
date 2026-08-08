import { o as __toESM } from "./_runtime.mjs";
import { t as supabase } from "./_ssr/client-CFjc3-zE.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "./_libs/tanstack__react-query.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { c as Select, o as Route$5, s as Input } from "./_ssr/router-Bf-IeJqy.mjs";
import { a as Pill, c as ScoreRing, i as PageHeader, n as InlineAlert, o as STAGE_TONE, r as LoadingPanel, s as STATUS_TONE, t as EmptyState, u as humanise } from "./_ssr/ui-kit-8AXO-XKI.mjs";
import { i as screenApplication, r as parseResume, t as draftEmail } from "./_ssr/agents.functions-DrAD3VOn.mjs";
import { n as recordAudit, t as errorMessage } from "./_ssr/audit-D-IvHi2z.mjs";
import { n as useAuth } from "./_ssr/use-auth-jlAZb80l.mjs";
import { i as stringType, n as numberType, r as objectType, t as arrayType } from "./_libs/zod.mjs";
import { A as RefreshCcw, D as ScrollText, Et as ArrowLeft, W as Mail, Y as History, dt as CircleCheck, et as FileUp, ot as CloudUpload, q as LoaderCircle, t as X, ut as CircleSlash, x as Shield, y as Sparkles } from "./_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_jobId-kEOFZFpH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function loadPdfjs() {
	const pdfjs = await import("./_libs/pdfjs-dist.mjs").then((n) => n.t);
	const worker = await import("./_ssr/pdf.worker.min-C4v1Kq3M.mjs");
	pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
	return pdfjs;
}
async function extractPdf(file, onProgress) {
	const pdfjs = await loadPdfjs();
	const buffer = await file.arrayBuffer();
	const doc = await pdfjs.getDocument({ data: buffer }).promise;
	let text = "";
	for (let i = 1; i <= doc.numPages; i++) {
		onProgress(`Reading page ${i} of ${doc.numPages}`, Math.round(i / doc.numPages * 55));
		const content = await (await doc.getPage(i)).getTextContent();
		text += content.items.map((item) => "str" in item ? item.str : "").join(" ") + "\n\n";
	}
	if (text.replace(/\s/g, "").length > 120) return {
		text: text.trim(),
		ocrUsed: false,
		pages: doc.numPages
	};
	onProgress("No text layer found — running OCR", 60);
	const { createWorker } = await import("./_libs/tesseract.js+unenv.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const worker = await createWorker("eng");
	let ocrText = "";
	const maxPages = Math.min(doc.numPages, 8);
	for (let i = 1; i <= maxPages; i++) {
		onProgress(`OCR page ${i} of ${maxPages}`, 60 + Math.round(i / maxPages * 35));
		const page = await doc.getPage(i);
		const viewport = page.getViewport({ scale: 2 });
		const canvas = document.createElement("canvas");
		canvas.width = viewport.width;
		canvas.height = viewport.height;
		const ctx = canvas.getContext("2d");
		if (!ctx) continue;
		await page.render({
			canvas,
			canvasContext: ctx,
			viewport
		}).promise;
		const { data } = await worker.recognize(canvas);
		ocrText += data.text + "\n\n";
	}
	await worker.terminate();
	return {
		text: ocrText.trim(),
		ocrUsed: true,
		pages: doc.numPages
	};
}
async function extractDocx(file, onProgress) {
	onProgress("Reading document", 40);
	const mammoth = await import("./_libs/mammoth.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const arrayBuffer = await file.arrayBuffer();
	return {
		text: (await mammoth.extractRawText({ arrayBuffer })).value.trim(),
		ocrUsed: false,
		pages: 1
	};
}
async function extractImage(file, onProgress) {
	onProgress("Running OCR on image", 45);
	const { createWorker } = await import("./_libs/tesseract.js+unenv.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const worker = await createWorker("eng");
	const { data } = await worker.recognize(file);
	await worker.terminate();
	return {
		text: data.text.trim(),
		ocrUsed: true,
		pages: 1
	};
}
async function extractResumeText(file, onProgress = () => {}) {
	const name = file.name.toLowerCase();
	if (name.endsWith(".pdf")) return extractPdf(file, onProgress);
	if (name.endsWith(".docx")) return extractDocx(file, onProgress);
	if (name.endsWith(".txt") || name.endsWith(".md")) return {
		text: (await file.text()).trim(),
		ocrUsed: false,
		pages: 1
	};
	if (/\.(png|jpe?g|webp)$/.test(name)) return extractImage(file, onProgress);
	throw new Error("Unsupported file type. Upload a PDF, DOCX, TXT or a scanned image.");
}
var ACCEPTED_RESUME_TYPES = ".pdf,.docx,.txt,.md,.png,.jpg,.jpeg,.webp";
var jobSchema = objectType({
	title: stringType().trim().min(2, "Title is required").max(120),
	description: stringType().trim().min(30, "Add a description of at least 30 characters").max(2e4),
	required_skills: arrayType(stringType()).min(1, "Add at least one required skill"),
	min_experience_years: numberType().min(0).max(40),
	interview_rounds: numberType().min(1).max(8)
});
var toList = (v) => v.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
function JobEditor({ job, onClose }) {
	const qc = useQueryClient();
	const [form, setForm] = (0, import_react.useState)({
		title: job.title ?? "",
		department: job.department ?? "",
		location: job.location ?? "",
		employment_type: job.employment_type ?? "full_time",
		seniority: job.seniority ?? "mid",
		description: job.description ?? "",
		required_skills: (job.required_skills ?? []).join(", "),
		nice_to_have_skills: (job.nice_to_have_skills ?? []).join(", "),
		min_experience_years: String(job.min_experience_years ?? 0),
		salary_min: job.salary_min == null ? "" : String(job.salary_min),
		salary_max: job.salary_max == null ? "" : String(job.salary_max),
		interview_rounds: String(job.interview_rounds ?? 3)
	});
	const [changeNote, setChangeNote] = (0, import_react.useState)("");
	const save = useMutation({
		mutationFn: async () => {
			const payload = {
				title: form.title.trim(),
				department: form.department.trim() || null,
				location: form.location.trim() || null,
				employment_type: form.employment_type,
				seniority: form.seniority,
				description: form.description.trim(),
				required_skills: toList(form.required_skills),
				nice_to_have_skills: toList(form.nice_to_have_skills),
				min_experience_years: Number(form.min_experience_years) || 0,
				salary_min: form.salary_min ? Number(form.salary_min) : null,
				salary_max: form.salary_max ? Number(form.salary_max) : null,
				interview_rounds: Number(form.interview_rounds) || 3
			};
			const parsed = jobSchema.safeParse(payload);
			if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid job details");
			const { data: updated, error } = await supabase.from("jobs").update(payload).eq("id", job.id).select().single();
			if (error) throw new Error(error.message);
			const { data: version } = await supabase.from("job_versions").select("id, version").eq("job_id", job.id).order("version", { ascending: false }).limit(1).maybeSingle();
			if (version?.id && changeNote.trim()) await supabase.from("job_versions").update({ change_summary: changeNote.trim() }).eq("id", version.id);
			await recordAudit({
				action: "job.update",
				entity_type: "job",
				entity_id: job.id,
				job_id: job.id,
				summary: `Edited job post “${updated.title}” — saved as version ${version?.version ?? updated.current_version}${changeNote.trim() ? `: ${changeNote.trim()}` : "."}`,
				details: {
					version: version?.version,
					required_skills: payload.required_skills
				}
			});
			return version?.version ?? updated.current_version;
		},
		onSuccess: (v) => {
			toast.success(`Saved as version ${v} — future screening runs use this description`);
			qc.invalidateQueries({ queryKey: ["job", job.id] });
			qc.invalidateQueries({ queryKey: ["job_versions", job.id] });
			qc.invalidateQueries({ queryKey: ["jobs"] });
			onClose();
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rise-in my-6 w-full max-w-2xl rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Edit job post"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							"Saving creates version ",
							(job.current_version ?? 1) + 1,
							". Existing scores stay tied to the version they were produced against."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "focus-ring rounded-md p-2",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Job title",
							value: form.title,
							onChange: (v) => setForm({
								...form,
								title: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Department",
							value: form.department,
							onChange: (v) => setForm({
								...form,
								department: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Location",
							value: form.location,
							onChange: (v) => setForm({
								...form,
								location: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
							label: "Employment type",
							value: form.employment_type,
							onChange: (v) => setForm({
								...form,
								employment_type: v
							}),
							options: [
								["full_time", "Full time"],
								["part_time", "Part time"],
								["contract", "Contract"],
								["internship", "Internship"]
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
							label: "Seniority",
							value: form.seniority,
							onChange: (v) => setForm({
								...form,
								seniority: v
							}),
							options: [
								["junior", "Junior"],
								["mid", "Mid"],
								["senior", "Senior"],
								["staff", "Staff"],
								["principal", "Principal"]
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Minimum experience (years)",
							type: "number",
							value: form.min_experience_years,
							onChange: (v) => setForm({
								...form,
								min_experience_years: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Salary min",
							type: "number",
							value: form.salary_min,
							onChange: (v) => setForm({
								...form,
								salary_min: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Salary max",
							type: "number",
							value: form.salary_max,
							onChange: (v) => setForm({
								...form,
								salary_max: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							label: "Interview rounds",
							type: "number",
							value: form.interview_rounds,
							onChange: (v) => setForm({
								...form,
								interview_rounds: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								label: "Required skills (comma separated)",
								value: form.required_skills,
								onChange: (v) => setForm({
									...form,
									required_skills: v
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								label: "Nice-to-have skills (comma separated)",
								value: form.nice_to_have_skills,
								onChange: (v) => setForm({
									...form,
									nice_to_have_skills: v
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "job-desc",
								className: "mb-1.5 block text-xs font-medium text-muted-foreground",
								children: "Job description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "job-desc",
								rows: 8,
								value: form.description,
								onChange: (e) => setForm({
									...form,
									description: e.target.value
								}),
								className: "focus-ring w-full resize-y rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								label: "What changed? (recorded on this version)",
								value: changeNote,
								onChange: setChangeNote,
								placeholder: "Dropped the Kubernetes requirement, raised the experience floor"
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => save.mutate(),
						disabled: save.isPending,
						className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60",
						style: {
							backgroundImage: "var(--gradient-primary)",
							color: "var(--primary-foreground)"
						},
						children: [save.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Save new version"]
					})]
				})
			]
		})
	});
}
function JobVersionHistory({ jobId, currentVersion }) {
	const [open, setOpen] = (0, import_react.useState)(null);
	const { data } = useQuery({
		queryKey: ["job_versions", jobId],
		queryFn: async () => {
			const { data, error } = await supabase.from("job_versions").select("*").eq("job_id", jobId).order("version", { ascending: false });
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const versions = data ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel mb-6 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline flex items-center gap-2 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4 text-accent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-sm font-semibold",
						children: [
							"Job description history (",
							versions.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: "accent",
						children: ["Live version v", currentVersion]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: versions.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-3 px-5 py-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-xs text-muted-foreground",
							children: ["v", v.version]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-medium",
								children: v.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: [
									v.change_summary,
									" · ",
									new Date(v.created_at).toLocaleString(),
									" · ",
									(v.required_skills ?? []).length,
									" ",
									"required skills · ",
									v.min_experience_years,
									"y minimum"
								]
							})]
						}),
						v.version === currentVersion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "success",
							children: "Current"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpen(v),
							className: "focus-ring rounded-lg bg-secondary px-3 py-1.5 text-xs hover:bg-surface-2",
							children: "View"
						})
					]
				}, v.id))
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel rise-in my-6 w-full max-w-2xl rounded-2xl p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-lg font-semibold",
								children: [
									open.title,
									" — v",
									open.version
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									open.change_summary,
									" · captured ",
									new Date(open.created_at).toLocaleString()
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOpen(null),
								className: "focus-ring rounded-md p-2",
								"aria-label": "Close",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-5 grid gap-3 text-xs sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: "Seniority / type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
									humanise(open.seniority ?? "—"),
									" · ",
									humanise(open.employment_type ?? "—")
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: "Experience floor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [open.min_experience_years, " years"] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted-foreground",
										children: "Required skills"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: (open.required_skills ?? []).join(", ") || "—" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted-foreground",
										children: "Nice to have"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: (open.nice_to_have_skills ?? []).join(", ") || "—" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border bg-surface-2/50 p-4 text-xs leading-relaxed",
							children: open.description
						})
					]
				})
			}) : null
		]
	});
}
function JobPipeline() {
	const { jobId } = Route$5.useParams();
	const qc = useQueryClient();
	const { canWrite } = useAuth();
	const fileRef = (0, import_react.useRef)(null);
	const [uploads, setUploads] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [openApp, setOpenApp] = (0, import_react.useState)(null);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const { data, isLoading } = useQuery({
		queryKey: ["job", jobId],
		queryFn: async () => {
			const [job, apps] = await Promise.all([supabase.from("jobs").select("*").eq("id", jobId).maybeSingle(), supabase.from("applications").select("*, candidate:candidates(*)").eq("job_id", jobId).order("manual_rank", {
				ascending: true,
				nullsFirst: false
			}).order("match_score", {
				ascending: false,
				nullsFirst: false
			})]);
			if (job.error) throw new Error(job.error.message);
			if (apps.error) throw new Error(apps.error.message);
			return {
				job: job.data,
				apps: apps.data ?? []
			};
		}
	});
	const setRow = (name, patch) => setUploads((rows) => rows.map((r) => r.name === name ? {
		...r,
		...patch
	} : r));
	const handleFiles = async (files) => {
		if (!files?.length || !data?.job) return;
		setBusy(true);
		setUploads(Array.from(files).map((f) => ({
			name: f.name,
			stage: "Queued",
			status: "working"
		})));
		for (const file of Array.from(files)) try {
			setRow(file.name, { stage: "Extracting text" });
			const extracted = await extractResumeText(file, (stage) => setRow(file.name, { stage }));
			setRow(file.name, { stage: "Parsing profile with AI" });
			const { profile, embedding } = await parseResume({ data: {
				text: extracted.text,
				fileName: file.name
			} });
			setRow(file.name, { stage: "Storing resume" });
			const { data: userRes } = await supabase.auth.getUser();
			const uid = userRes.user?.id ?? "anon";
			const path = `${uid}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
			const up = await supabase.storage.from("resumes").upload(path, file, { upsert: false });
			if (up.error) console.error(up.error);
			const dedupe = (profile.email || profile.full_name).toLowerCase().trim();
			const { data: existing } = await supabase.from("candidates").select("id").eq("dedupe_key", dedupe).maybeSingle();
			const candidatePayload = {
				full_name: profile.full_name,
				email: profile.email || null,
				phone: profile.phone || null,
				location: profile.location || null,
				headline: profile.headline || null,
				years_experience: profile.years_experience,
				skills: profile.skills,
				education: profile.education,
				work_history: profile.work_history,
				links: profile.links,
				resume_text: extracted.text.slice(0, 1e5),
				resume_file_name: file.name,
				resume_storage_path: up.error ? null : path,
				ocr_used: extracted.ocrUsed,
				dedupe_key: dedupe,
				embedding: embedding.length ? embedding : null,
				created_by: uid
			};
			let candidateId = existing?.id;
			if (candidateId) {
				const { error } = await supabase.from("candidates").update(candidatePayload).eq("id", candidateId);
				if (error) throw new Error(error.message);
			} else {
				const { data: ins, error } = await supabase.from("candidates").insert(candidatePayload).select("id").single();
				if (error) throw new Error(error.message);
				candidateId = ins.id;
			}
			const { data: app, error: appErr } = await supabase.from("applications").upsert({
				job_id: jobId,
				candidate_id: candidateId
			}, { onConflict: "job_id,candidate_id" }).select("id").single();
			if (appErr) throw new Error(appErr.message);
			await recordAudit({
				action: "resume.ingest",
				entity_type: "candidate",
				entity_id: candidateId,
				job_id: jobId,
				summary: `Ingested resume “${file.name}” for ${profile.full_name}${extracted.ocrUsed ? " (OCR used)" : ""}.`,
				details: {
					pages: extracted.pages,
					ocr: extracted.ocrUsed
				}
			});
			setRow(file.name, { stage: "Screening agent scoring" });
			const result = await screenApplication({ data: { applicationId: app.id } });
			setRow(file.name, {
				stage: `Scored ${result.score}/100 · ${result.recommendation}`,
				status: "done"
			});
		} catch (error) {
			setRow(file.name, {
				stage: errorMessage(error),
				status: "error"
			});
		}
		setBusy(false);
		qc.invalidateQueries({ queryKey: ["job", jobId] });
		qc.invalidateQueries({ queryKey: ["dashboard"] });
		toast.success("Resume processing finished");
	};
	const decide = useMutation({
		mutationFn: async ({ app, decision, comment }) => {
			const stage = decision === "approved" ? "shortlisted" : "rejected";
			const finalComment = comment || `Human ${decision} the agent recommendation “${app.ai_recommendation ?? "n/a"}”.`;
			const { error } = await supabase.from("applications").update({
				status: decision,
				stage,
				review_comment: comment || null
			}).eq("id", app.id);
			if (error) throw new Error(error.message);
			const { error: apErr } = await supabase.from("approvals").insert({
				application_id: app.id,
				entity_type: "application",
				entity_id: app.id,
				decision,
				previous_value: {
					stage: app.stage,
					status: app.status
				},
				new_value: {
					stage,
					status: decision
				},
				comment: finalComment
			});
			if (apErr) throw new Error(apErr.message);
			await recordAudit({
				action: `application.${decision}`,
				entity_type: "application",
				entity_id: app.id,
				job_id: jobId,
				summary: `${decision === "approved" ? "Approved" : "Rejected"} ${app.candidate?.full_name} — agent had recommended “${app.ai_recommendation ?? "n/a"}” at ${app.match_score ?? "?"}/100.`,
				details: {
					decision,
					agent_recommendation: app.ai_recommendation,
					comment: finalComment
				}
			});
		},
		onSuccess: () => {
			toast.success("Decision recorded and audited");
			setOpenApp(null);
			qc.invalidateQueries({ queryKey: ["job", jobId] });
			qc.invalidateQueries({ queryKey: ["dashboard"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const changeRank = useMutation({
		mutationFn: async ({ app, rank, comment }) => {
			const { error } = await supabase.from("applications").update({
				manual_rank: rank,
				review_comment: comment
			}).eq("id", app.id);
			if (error) throw new Error(error.message);
			const { error: apErr } = await supabase.from("approvals").insert({
				application_id: app.id,
				entity_type: "application",
				entity_id: app.id,
				decision: "rank_modified",
				previous_value: { manual_rank: app.manual_rank },
				new_value: { manual_rank: rank },
				comment
			});
			if (apErr) throw new Error(apErr.message);
			await recordAudit({
				action: "application.rank_modified",
				entity_type: "application",
				entity_id: app.id,
				job_id: jobId,
				summary: `Modified rank for ${app.candidate?.full_name} to ${rank}.`,
				details: {
					previous_rank: app.manual_rank,
					new_rank: rank,
					comment
				}
			});
		},
		onSuccess: () => {
			toast.success("Rank updated and audited");
			qc.invalidateQueries({ queryKey: ["job", jobId] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const rescreen = useMutation({
		mutationFn: async (appId) => screenApplication({ data: { applicationId: appId } }),
		onSuccess: (r) => {
			toast.success(`Re-screened — ${r.score}/100 (${r.recommendation})`);
			qc.invalidateQueries({ queryKey: ["job", jobId] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const email = useMutation({
		mutationFn: async ({ appId, kind }) => draftEmail({ data: {
			applicationId: appId,
			kind
		} }),
		onSuccess: () => {
			toast.success("Draft created — review it under Emails before sending");
			qc.invalidateQueries({ queryKey: ["emails"] });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingPanel, {
		rows: 6,
		label: "Loading pipeline…"
	});
	if (!data?.job) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleSlash, { className: "size-6" }),
		title: "Job not found",
		description: "It may have been deleted."
	});
	const job = data.job;
	const apps = data.apps;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/jobs",
			className: "focus-ring mb-4 inline-flex items-center gap-1.5 rounded text-xs text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), "All job posts"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: [job.department, job.location].filter(Boolean).join(" · ") || "Requisition",
			title: job.title,
			description: `Screening rubric: ${(job.required_skills ?? []).join(", ") || "no required skills set"} · minimum ${job.min_experience_years} years · ${job.interview_rounds} interview rounds.`,
			actions: canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					multiple: true,
					accept: ACCEPTED_RESUME_TYPES,
					className: "hidden",
					onChange: (e) => {
						handleFiles(e.target.files);
						e.target.value = "";
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setEditing(true),
					className: "focus-ring rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-surface-2",
					children: "Edit job post"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => fileRef.current?.click(),
					disabled: busy,
					className: "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-60",
					style: {
						backgroundImage: "var(--gradient-primary)",
						color: "var(--primary-foreground)"
					},
					children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "size-4" }), "Upload resumes"]
				})
			] }) : null
		}),
		editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobEditor, {
			job,
			onClose: () => setEditing(false)
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobVersionHistory, {
				jobId: job.id,
				currentVersion: Number(job.current_version ?? 1)
			})
		}),
		uploads.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel mb-6 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "flex items-center gap-2 font-display text-sm font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "size-4 text-accent" }), "Ingestion pipeline"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-2",
				children: uploads.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-xs",
					children: [
						u.status === "working" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 shrink-0 animate-spin text-primary" }) : u.status === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5 shrink-0 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleSlash, { className: "size-3.5 shrink-0 text-destructive" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate font-mono",
							children: u.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: u.status === "error" ? "text-destructive" : "text-muted-foreground",
							children: u.stage
						})
					]
				}, u.name))
			})]
		}) : null,
		apps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "size-6" }),
			title: "No candidates yet",
			description: "Upload PDF, DOCX, TXT or scanned resumes. Text is extracted in your browser (with OCR fallback), parsed into a structured profile, then scored against this role.",
			...canWrite ? { action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => fileRef.current?.click(),
				className: "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold",
				style: {
					backgroundImage: "var(--gradient-primary)",
					color: "var(--primary-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "size-4" }), "Upload resumes"]
			}) } : {}
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline flex items-center justify-between px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-sm font-semibold",
					children: [
						"Ranked candidates (",
						apps.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					tone: "neutral",
					children: "Ordered by explainable match score"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: apps.map((app, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-2/50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
							score: app.match_score,
							size: 52
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-semibold",
									children: app.candidate?.full_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: [
										app.candidate?.headline || "—",
										" · ",
										app.candidate?.years_experience ?? 0,
										"y",
										app.candidate?.ocr_used ? " · OCR" : ""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex flex-wrap gap-1",
									children: [(app.matched_skills ?? []).slice(0, 4).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-success/12 px-1.5 py-0.5 text-[10px] text-success",
										children: s
									}, s)), (app.missing_skills ?? []).slice(0, 3).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-destructive/12 px-1.5 py-0.5 text-[10px] text-destructive",
										children: s
									}, s))]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: STAGE_TONE[app.stage] ?? "neutral",
									children: humanise(app.stage)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: STATUS_TONE[app.status] ?? "neutral",
									children: humanise(app.status)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setOpenApp({
										...app,
										listIndex: index + 1
									}),
									className: "focus-ring rounded-lg bg-secondary px-3 py-2 text-xs font-medium hover:bg-surface-2",
									children: "Review"
								})
							]
						})
					]
				}, app.id))
			})]
		}),
		openApp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewDrawer, {
			app: openApp,
			canWrite,
			onClose: () => setOpenApp(null),
			onDecide: (decision, comment) => decide.mutate({
				app: openApp,
				decision,
				comment
			}),
			deciding: decide.isPending,
			onChangeRank: (rank, comment) => changeRank.mutate({
				app: openApp,
				rank,
				comment
			}),
			changingRank: changeRank.isPending,
			onRescreen: () => rescreen.mutate(openApp.id),
			rescreening: rescreen.isPending,
			onEmail: (kind) => email.mutate({
				appId: openApp.id,
				kind
			}),
			emailing: email.isPending
		}) : null
	] });
}
function ReviewDrawer({ app, canWrite, onClose, onDecide, deciding, onChangeRank, changingRank, onRescreen, rescreening, onEmail, emailing }) {
	const breakdown = app.score_breakdown ?? {};
	const components = breakdown.components ?? [];
	const bias = app.bias_notes ?? {};
	const [comment, setComment] = (0, import_react.useState)(app.review_comment ?? "");
	const [rank, setRank] = (0, import_react.useState)(String(app.manual_rank ?? app.listIndex ?? ""));
	const handleReject = () => {
		if (!comment.trim()) {
			toast.error("A comment is required when rejecting a candidate.");
			return;
		}
		onDecide("rejected", comment);
	};
	const handleRank = () => {
		const r = Number(rank);
		if (!r || isNaN(r)) {
			toast.error("Please enter a valid number for rank.");
			return;
		}
		if (!comment.trim()) {
			toast.error("A comment is required to explain the rank modification.");
			return;
		}
		onChangeRank(r, comment);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex justify-end bg-background/70 backdrop-blur-sm",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "glass-panel h-full w-full max-w-xl overflow-y-auto rounded-l-2xl p-6",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
							score: app.match_score,
							size: 64
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold",
								children: app.candidate?.full_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: app.candidate?.headline || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									app.candidate?.email || "no email",
									" · ",
									app.candidate?.location || "location unknown"
								]
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "focus-ring rounded-md p-2",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: STAGE_TONE[app.stage] ?? "neutral",
							children: humanise(app.stage)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: STATUS_TONE[app.status] ?? "neutral",
							children: humanise(app.status)
						}),
						app.ai_recommendation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
							tone: app.ai_recommendation === "advance" ? "success" : app.ai_recommendation === "reject" ? "danger" : "warning",
							children: ["Agent: ", app.ai_recommendation]
						}) : null,
						app.ai_confidence != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
							tone: "neutral",
							children: [
								"Confidence ",
								Math.round(app.ai_confidence * 100),
								"%"
							]
						}) : null
					]
				}),
				app.ai_summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-2 font-display text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-primary" }), "Agent assessment"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: app.ai_summary
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InlineAlert, {
						tone: "warning",
						title: "Not screened yet",
						children: "Run the screening agent to generate an explainable score for this candidate."
					})
				}),
				components.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-semibold",
							children: "Why this score"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: breakdown.method
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-3",
							children: components.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-border bg-surface-2/50 p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: c.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-muted-foreground",
											children: [
												c.score,
												"/100 · weight ",
												Math.round(c.weight * 100),
												"%"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 h-1.5 overflow-hidden rounded-full bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full",
											style: {
												width: `${c.score}%`,
												backgroundImage: "var(--gradient-primary)"
											}
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-[11px] leading-relaxed text-muted-foreground",
										children: c.rationale
									})
								]
							}, c.key))
						})
					]
				}) : null,
				(breakdown.strengths ?? []).length || (breakdown.risks ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-semibold uppercase tracking-wider text-success",
						children: "Strengths"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1.5 text-xs text-muted-foreground",
						children: (breakdown.strengths ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", s] }, i))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-semibold uppercase tracking-wider text-warning",
						children: "Risks"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1.5 text-xs text-muted-foreground",
						children: (breakdown.risks ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", s] }, i))
					})] })]
				}) : null,
				bias.statement ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 rounded-xl border border-border bg-surface-2/50 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-3.5" }), "Fairness controls"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs leading-relaxed text-muted-foreground",
							children: bias.statement
						}),
						(bias.excluded_attributes ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[11px] text-muted-foreground",
							children: ["Excluded from scoring: ", (bias.excluded_attributes ?? []).join(", ")]
						}) : null
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-2 font-display text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "size-4 text-muted-foreground" }), "Resume extract"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-2 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border bg-background/60 p-3 font-mono text-[11px] leading-relaxed text-muted-foreground",
						children: String(app.candidate?.resume_text ?? "").slice(0, 4e3) || "No text extracted."
					})]
				}),
				canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sticky bottom-0 mt-8 -mx-6 border-t border-border bg-surface/90 px-6 py-4 backdrop-blur space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "review-comment",
								className: "text-xs font-semibold text-muted-foreground",
								children: "Add a comment (required for rejections & rank changes)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "review-comment",
								value: comment,
								onChange: (e) => setComment(e.target.value),
								placeholder: "E.g. Strong technical skills, but lacks leadership experience.",
								className: "focus-ring w-full resize-y rounded-xl border border-input bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary/50 min-h-[80px]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 border-b border-border/50 pb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "manual-rank",
									className: "text-xs font-semibold text-muted-foreground whitespace-nowrap",
									children: "Modify rank"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "manual-rank",
									type: "number",
									value: rank,
									onChange: (e) => setRank(e.target.value),
									className: "focus-ring w-20 rounded-xl border border-input bg-background/60 px-3 py-1.5 text-sm outline-none focus:border-primary/50"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleRank,
									disabled: changingRank,
									className: "focus-ring inline-flex items-center gap-2 rounded-xl border border-border px-3 py-1.5 text-xs font-medium hover:bg-surface-2 disabled:opacity-60",
									children: changingRank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }) : "Save rank"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: "Every decision here is written to the approvals ledger and the audit trail."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => onDecide("approved", comment),
									disabled: deciding,
									className: "focus-ring inline-flex items-center gap-2 rounded-xl bg-success/15 px-4 py-2.5 text-sm font-semibold text-success transition-colors hover:bg-success/25 disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), "Approve & shortlist"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleReject,
									disabled: deciding,
									className: "focus-ring inline-flex items-center gap-2 rounded-xl bg-destructive/12 px-4 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/20 disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleSlash, { className: "size-4" }), "Reject"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: onRescreen,
									disabled: rescreening,
									className: "focus-ring inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm disabled:opacity-60",
									children: [rescreening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "size-4" }), "Re-screen"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative group inline-flex",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => onEmail(app.stage === "rejected" ? "rejection" : "interview_invite"),
										disabled: emailing || app.stage !== "rejected" && app.status !== "approved",
										title: app.stage !== "rejected" && app.status !== "approved" ? "Approve this candidate before scheduling or inviting them." : "",
										className: "focus-ring inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm disabled:opacity-60",
										children: [emailing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }), "Draft email"]
									})
								})
							]
						})
					]
				}) : null
			]
		})
	});
}
//#endregion
export { JobPipeline as component };
