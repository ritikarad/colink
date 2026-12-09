import { describe, expect, it } from "vitest";
import { EmailDomainPolicy } from "./email-domain-policy";
import { PasswordPolicy } from "./password-policy";

const policy = EmailDomainPolicy.of(["copointai.com"]);

describe("EmailDomainPolicy", () => {
  it.each([
    ["nisha@copointai.com", true],
    ["Nisha@CoPointAI.com", true],
    ["nisha@gmail.com", false],
    ["nisha@evil-copointai.com", false],
    ["nisha@copointai.com.evil.io", false],
    ["@copointai.com", false],
    ["not-an-email", false],
  ])("%s → %s", (email, allowed) => {
    expect(policy.allows(email)).toBe(allowed);
  });

  it("normalises an allowed email", () => {
    const r = policy.check("  Nisha@CoPointAI.com ");
    expect(r.ok && r.value).toBe("nisha@copointai.com");
  });

  it("explains a refused email and how to fix it", () => {
    const r = policy.check("nisha@gmail.com");
    expect(!r.ok && r.error.field).toBe("email");
    expect(!r.ok && r.error.message).toMatch(/Use your CoPoint work email address/);
  });
});

describe("PasswordPolicy", () => {
  it("rejects 11 characters and accepts 12", () => {
    expect(PasswordPolicy.check("a".repeat(11)).ok).toBe(false);
    expect(PasswordPolicy.check("a".repeat(12)).ok).toBe(true);
  });

  it("rejects absurdly long passwords", () => {
    expect(PasswordPolicy.check("a".repeat(129)).ok).toBe(false);
  });
});
