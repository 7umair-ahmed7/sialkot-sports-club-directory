import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import {
  isDatabaseConfigured,
  isSupabaseConfigured,
  isSupabaseStorageConfigured,
} from "@/lib/utils";

export const dynamic = "force-dynamic";

/**
 * GET /api/health
 * Deployment smoke-test endpoint verifying database connectivity and runtime configuration.
 * Never exposes credentials or sensitive details.
 */
export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  const authConfigured = isSupabaseConfigured();
  const storageConfigured = isSupabaseStorageConfigured();

  let dbConnected = false;
  if (dbConfigured) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbConnected = true;
    } catch (error) {
      console.error("Health check DB ping failed:", error.message);
      dbConnected = false;
    }
  }

  const healthy = dbConfigured ? dbConnected : false;

  return NextResponse.json(
    {
      status: healthy ? "ok" : "degraded",
      checks: {
        database: dbConnected ? "connected" : dbConfigured ? "unreachable" : "unconfigured",
        supabaseAuth: authConfigured ? "configured" : "unconfigured",
        supabaseStorage: storageConfigured ? "configured" : "unconfigured",
      },
      timestamp: new Date().toISOString(),
    },
    { status: healthy ? 200 : 503 }
  );
}
