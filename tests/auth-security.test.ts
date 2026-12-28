import { describe, it, expect, beforeEach } from "vitest";
import { hashPassword, verifyPassword } from "@/server/auth/password";
import {
  generateOpaqueToken,
  hashToken,
  verifySameOriginRequest,
} from "@/server/auth/tokens";
import { checkRateLimit, resetRateLimitBuckets } from "@/server/auth/rate-limit";
import { registerSchema, resetPasswordSchema } from "@/lib/validators/auth";

describe("Authentication & Security Primitives", () => {
  beforeEach(() => {
    resetRateLimitBuckets();
  });

  it("hashes passwords with unique salts and verifies accurately", async () => {
    const hashA = await hashPassword("WorkPilot#2026");
    const hashB = await hashPassword("WorkPilot#2026");

    expect(hashA).toMatch(/^scrypt\$/);
    expect(hashA).not.toEqual(hashB);
    expect(await verifyPassword("WorkPilot#2026", hashA)).toBe(true);
    expect(await verifyPassword("WrongPass#123", hashA)).toBe(false);
    expect(await verifyPassword("WorkPilot#2026", "malformed-hash")).toBe(false);
  });

  it("generates opaque tokens and hashes deterministically with HMAC", () => {
    const raw = generateOpaqueToken(32);
    expect(raw).toHaveLength(64);

    const hashed1 = hashToken(raw);
    const hashed2 = hashToken(raw);
    expect(hashed1).toEqual(hashed2);
    expect(hashed1).not.toEqual(raw);
  });

  it("blocks cross-origin mutating requests while allowing same-origin", () => {
    const sameOriginReq = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        host: "localhost:3000",
        origin: "http://localhost:3000",
      },
    });
    expect(verifySameOriginRequest(sameOriginReq)).toBe(true);

    const crossOriginReq = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        host: "localhost:3000",
        origin: "https://evil-attacker.example",
      },
    });
    expect(verifySameOriginRequest(crossOriginReq)).toBe(false);
  });

  it("enforces rate limiting window correctly", () => {
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000).allowed).toBe(true);
    const third = checkRateLimit("login:1.2.3.4", 2, 60_000);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
  });

  it("validates registration and password reset complexity", () => {
    const weakReg = registerSchema.safeParse({
      name: "A",
      email: "bad-email",
      password: "short",
    });
    expect(weakReg.success).toBe(false);

    const goodReg = registerSchema.safeParse({
      name: "Dr. Anjali Verma",
      email: "anjali@clinic.in",
      phone: "+91 98111 22233",
      password: "ClinicPassword9",
    });
    expect(goodReg.success).toBe(true);

    const badReset = resetPasswordSchema.safeParse({
      token: "short",
      password: "onlyletters",
    });
    expect(badReset.success).toBe(false);
  });
});
