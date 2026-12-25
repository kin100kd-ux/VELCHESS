
// VELCHESS SUPABASE CONNECTION

const SUPABASE_URL = "https://omycvzfuxdmzpwdwmrfq.supabase.co";
const SUPABASE_KEY = "sb_publishable_2DSE5ApRlo-V8K2mpOo7Qg_kmLIUoMF";

window.velchessSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("VELCHESS database connection initialized.");

// VELCHESS AUTHENTICATION

const auth = window.velchessSupabase.auth;

// Current account state
window.velchessUser = null;

// Check existing login session
auth.getSession().then(({ data, error }) => {
    if (error) {
        console.error("Session error:", error.message);
        return;
    }

    window.velchessUser = data.session?.user ?? null;

    console.log(
        window.velchessUser
            ? "VELCHESS user session restored."
            : "No active VELCHESS session."
    );
});

// Listen for login and logout
auth.onAuthStateChange((event, session) => {
    window.velchessUser = session?.user ?? null;

    console.log("Authentication event:", event);
});
