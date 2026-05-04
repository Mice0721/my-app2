import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  const user = await req.json();

  await supabase.from("pending_users").delete().eq("id", user.id);

  return Response.json({ success: true });
}