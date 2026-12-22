import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// ตัวแปรเก็บ Supabase client แบบ Singleton (สร้างครั้งเดียวแล้วใช้ซ้ำทั่วทั้งฝั่ง Browser)
let browserClient: SupabaseClient | null = null;

/**
 * ตรวจสอบว่ามีการตั้งค่า Supabase Environment Variables ครบถ้วนและไม่ใช่ค่าตัวอย่าง (placeholder)
 * หากยังไม่ได้ตั้งค่า แอปจะทำงานในโหมด Offline / LocalStorage ได้โดยไม่พัง
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return false;
  }

  // ป้องกันกรณีผู้ใช้คัดลอกไฟล์ .env.example มาแล้วยังไม่ได้ใส่ค่าจริง
  const placeholderKeywords = [
    "your-project",
    "your_supabase",
    "your-anon-key",
    "placeholder",
    "example.supabase.co",
  ];

  const lowerUrl = url.toLowerCase();
  const lowerKey = anonKey.toLowerCase();

  const hasPlaceholder = placeholderKeywords.some(
    (keyword) => lowerUrl.includes(keyword) || lowerKey.includes(keyword)
  );

  if (hasPlaceholder) {
    return false;
  }

  return lowerUrl.startsWith("http://") || lowerUrl.startsWith("https://");
}

/**
 * คืนค่า Supabase Client สำหรับเรียกใช้งานจากฝั่ง Browser
 * คืนค่า null ทันทีหากยังไม่ได้ตั้งค่า .env.local
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!browserClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.trim();
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!.trim();

    browserClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }

  return browserClient;
}
