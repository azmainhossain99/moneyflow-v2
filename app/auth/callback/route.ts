/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const DEFAULT_CATEGORIES = [
  { name: "Salary", icon: "💼", type: "income" },
  { name: "Freelance", icon: "💻", type: "income" },
  { name: "Business", icon: "🏢", type: "income" },
  { name: "Investment", icon: "📈", type: "income" },
  { name: "Gift", icon: "🎁", type: "income" },
  { name: "Housing", icon: "🏠", type: "expense" },
  { name: "Food", icon: "🍜", type: "expense" },
  { name: "Transport", icon: "🚗", type: "expense" },
  { name: "Shopping", icon: "🛒", type: "expense" },
  { name: "Entertainment", icon: "🎬", type: "expense" },
  { name: "Health", icon: "💊", type: "expense" },
  { name: "Education", icon: "📚", type: "expense" },
  { name: "Utilities", icon: "💡", type: "expense" },
  { name: "Mobile", icon: "📱", type: "expense" },
];

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const sb = supabase as any;
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      const userId = data.user.id;
      const name = data.user.user_metadata?.full_name ?? data.user.email ?? "User";
      const avatar = data.user.user_metadata?.avatar_url ?? null;

      // Upsert profile
      await sb.from("profiles").upsert({ id: userId, name, avatar_url: avatar, currency: "৳" });

      // Seed default categories for new users
      const { count } = await sb
        .from("categories")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId);

      if (!count) {
        await sb.from("categories").insert(
          DEFAULT_CATEGORIES.map(c => ({ ...c, user_id: userId, is_default: true }))
        );
      }

      return NextResponse.redirect(`${origin}/`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}
