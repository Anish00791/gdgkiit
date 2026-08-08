import { n as createServerFn } from "./server-C8CkcTPM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DEQn9RB-.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BJD7MP_a.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agents.functions-DrAD3VOn.js
/**
* HireFlow agent layer — every AI step runs server-side, is scoped to the
* signed-in user via RLS, and writes an immutable audit event.
*/
var parseResume = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("5bba7516af0795c1a71b509bd39d70f633fe10fbbe9e8232081fec01763e3001"));
var screenApplication = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("c700293b3df73ba56ea1561afc5e1055f810266eac2e40b465de8cf22b4e0bca"));
var generateQuestions = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("0ad1f34bbb5a5179c9254aecd9b63695a003e982e5db57f5992302ff54b110ae"));
var draftEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("1b63c4e07d15300b4672a9edb802bcb7b8bee947ee3e990535dcf3160c6bb64f"));
var summarizeFeedback = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("84aafc14d15f7fa4b658f529500a5532fd74d61904c77bad78de9d5f8f557efa"));
var semanticSearch = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("e526df1f1b36e889ebcac9410688fbde29314434c6b28ed7bc9f37e96b93d7f0"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => d).handler(createSsrRpc("a8e62c030cf944de3ea5aa13255b18592795be2a5f99f85f390a47467ff38aa6"));
//#endregion
export { semanticSearch as a, screenApplication as i, generateQuestions as n, summarizeFeedback as o, parseResume as r, draftEmail as t };
