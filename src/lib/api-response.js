import { NextResponse } from "next/server";

/**
 * Standardized JSON success response.
 */
export function apiSuccess(data, { status = 200, meta } = {}) {
  const payload = meta ? { data, meta } : { data };
  return NextResponse.json(payload, { status });
}

/**
 * Standardized JSON error response.
 */
export function apiError({ code = "INTERNAL_ERROR", message, status = 500, fieldErrors }) {
  const error = { code, message };
  if (fieldErrors) {
    error.fieldErrors = fieldErrors;
  }
  return NextResponse.json({ error }, { status });
}
