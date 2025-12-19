import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  await supabase.auth.signOut();

  return NextResponse.redirect(new URL("/admin/login", request.url), {
    status: 302,
  });
}

// Also handle GET requests (in case someone navigates directly)
export async function GET(request: Request) {
  const supabase = await createClient();
  await supabase.auth.signOut();

  return NextResponse.redirect(new URL("/admin/login", request.url), {
    status: 302,
  });
}
