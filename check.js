const fs = require('fs');
const env = fs.readFileSync('frontend/.env', 'utf8');
const url = env.match(/VITE_SUPABASE_URL="(.*?)"/)[1];
const key = env.match(/VITE_SUPABASE_PUBLISHABLE_KEY="(.*?)"/)[1];
fetch(url + '/rest/v1/jobs?select=id&limit=1', { headers: { 'apikey': key, 'Authorization': 'Bearer ' + key } })
  .then(r => r.json().then(j => ({status: r.status, body: j})))
  .then(console.log);
