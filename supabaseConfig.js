const SUPABASE_URL = 'https://wkxrdrazccbmpwoynmqa.supabase.co';
const SUPABASE_KEY = 'sb_publishable_lTDz2LVFVFJHRolmw3Er8A_9xX6dW-U';

let clientInstance = null;

try {
    // 1. Use window.supabase to target the CDN library directly
    if (typeof window.supabase !== 'undefined') {
        clientInstance = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        console.log("✅ Amila Database Connected");
    } else {
        console.error("❌ Supabase CDN Library not found.");
    }
} catch (err) {
    console.error("❌ Config Error:", err);
}

// 2. EXPORT AS 'supabase' so your other files find what they need
export const supabase = clientInstance;