import { NextRequest, NextResponse } from "next/server";
import type { AppState } from "@/types";

/**
 * POST /api/sync
 * Endpoint สำหรับรับและตรวจสอบความถูกต้องของข้อมูล AppState ที่ส่งมาจากฝั่ง Client
 * (สามารถต่อยอดเพิ่มการตรวจสอบฝั่ง Server หรือเขียนลงฐานข้อมูลเพิ่มเติมในอนาคตได้)
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { state?: Partial<AppState> };

    if (!body || typeof body !== "object" || !body.state) {
      return NextResponse.json(
        { ok: false, error: "Missing 'state' payload in request body." },
        { status: 400 }
      );
    }

    const { state } = body;

    if (!state.profile || !state.skillStats) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid state format: 'profile' and 'skillStats' are required.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      syncedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
