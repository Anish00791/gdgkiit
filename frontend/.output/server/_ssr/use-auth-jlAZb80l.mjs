import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CFjc3-zE.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-auth-jlAZb80l.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var initial = {
	loading: true,
	session: null,
	user: null,
	roles: [],
	profile: null
};
function useAuth() {
	const [state, setState] = (0, import_react.useState)(initial);
	(0, import_react.useEffect)(() => {
		let active = true;
		const hydrate = async (session) => {
			if (!session?.user) {
				if (active) setState({
					...initial,
					loading: false
				});
				return;
			}
			const [{ data: roles }, { data: profile }] = await Promise.all([supabase.from("user_roles").select("role").eq("user_id", session.user.id), supabase.from("profiles").select("id, full_name, email, title").eq("id", session.user.id).maybeSingle()]);
			if (!active) return;
			setState({
				loading: false,
				session,
				user: session.user,
				roles: (roles ?? []).map((r) => r.role),
				profile: profile ?? null
			});
		};
		supabase.auth.getSession().then(({ data }) => hydrate(data.session));
		const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
			hydrate(session);
		});
		return () => {
			active = false;
			sub.subscription.unsubscribe();
		};
	}, []);
	const isAdmin = state.roles.includes("admin");
	const canWrite = isAdmin || state.roles.includes("recruiter") || state.roles.includes("hiring_manager");
	return {
		...state,
		canWrite,
		isAdmin
	};
}
var ROLE_LABEL = {
	admin: "Administrator",
	recruiter: "Recruiter",
	hiring_manager: "Hiring manager",
	viewer: "Viewer"
};
//#endregion
export { useAuth as n, ROLE_LABEL as t };
