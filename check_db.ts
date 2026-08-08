import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";

dotenv.config({ path: "./frontend/.env" });

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY!
);

async function check() {
  console.log("Checking jobs table...");
  const { data, error } = await supabase.from("jobs").select("*").limit(1);
  if (error) {
    console.error("Error querying jobs:", error.message);
  } else {
    console.log("Jobs query successful. Data:", data);
  }
}
check();
