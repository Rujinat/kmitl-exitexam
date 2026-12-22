import { NextRequest, NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { isSupabaseConfigured } from "@/lib/supabase";

/**
 * GET /auth/callback?code=...
 * รับการ Redirect กลับมาจาก Supabase OAuth (เช่น Google Login)
 * แลกเปลี่ยน Authorization Code เป็น Session Cookie แล้วพากลับไปหน้าแรก (/)
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const redirectUrl = new URL("/", requestUrl.origin);

  const response = NextResponse.redirect(redirectUrl);

  if (code && isSupabaseConfigured()) {
    try {
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!.trim(),
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!.trim(),
        {
          cookies: {
            getAll() {
              return request.cookies.getAll();
            },
            setAll(
              cookiesToSet: {
                name: string;
                value: string;
                options?: CookieOptions;
              }[]
            ) {
              cookiesToSet.forEach(({ name, value, options }) => {
                response.cookies.set(name, value, options);
              });
            },
          },
        }
      );

      await supabase.auth.exchangeCodeForSession(code);
    } catch (error) {
      console.warn(
        "[GET /auth/callback] แลกเปลี่ยน OAuth code ไม่สำเร็จ:",
        error
      );
    }
  }

  return response;
}
