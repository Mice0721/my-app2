import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  const user = await req.json();

  // 1. allowed_users에 추가
  await supabase.from("allowed_users").insert([
    {
      email: user.email,
      password: user.password,
    },
  ]);

  // 2. pending_users에서 삭제
  await supabase.from("pending_users").delete().eq("id", user.id);

  return Response.json({ success: true });
}