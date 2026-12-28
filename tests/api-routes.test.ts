import { describe, it, expect, vi, beforeEach } from "vitest";

const cookiesMock = vi.fn(async () => ({
  get: () => undefined,
  set: () => undefined,
  delete: () => undefined,
}));

vi.mock("next/headers", () => ({
  cookies: cookiesMock,
}));

describe("API Route Auth & Validation Guards", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects unauthenticated GET /api/onboarding with 401", async () => {
    const { GET } = await import("@/app/api/onboarding/route");
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.ok).toBe(false);
  });

  it("rejects unauthenticated PATCH /api/ai-employees/[id]/toggle with 401", async () => {
    const { PATCH } = await import("@/app/api/ai-employees/[id]/toggle/route");
    const request = new Request("http://localhost:3000/api/ai-employees/emp_1/toggle", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", host: "localhost:3000", origin: "http://localhost:3000" },
      body: JSON.stringify({ isActive: false }),
    });

    const response = await PATCH(request, {
      params: Promise.resolve({ id: "emp_1" }),
    });
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.ok).toBe(false);
  });

  it("rejects invalid /api/contact payload with 400 before hitting DB", async () => {
    const { POST } = await import("@/app/api/contact/route");
    const request = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", host: "localhost:3000", origin: "http://localhost:3000" },
      body: JSON.stringify({ name: "A", email: "invalid" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
  });

  it("redirects /api/auth/google cleanly when Google OAuth is unconfigured", async () => {
    delete process.env.GOOGLE_CLIENT_ID;
    delete process.env.GOOGLE_CLIENT_SECRET;
    const { GET } = await import("@/app/api/auth/google/route");
    const response = await GET();

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toContain("error=google_not_configured");
  });
});
