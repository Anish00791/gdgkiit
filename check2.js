const fs = require('fs');
const env = fs.readFileSync('frontend/.env', 'utf8');
const url = env.match(/VITE_SUPABASE_URL="(.*?)"/)[1];
const key = env.match(/VITE_SUPABASE_PUBLISHABLE_KEY="(.*?)"/)[1];
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(url, key);

async function check() {
  const { data: { user } } = await supabase.auth.getUser(); // Wait, anon key cannot do this without login! I don't have the user token!
}
check();
