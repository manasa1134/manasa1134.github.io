import { describe, expect, it } from "vitest";
import { buildMailto, contactSchema } from "@/lib/mailto";

describe("contact form mailto", () => {
  it("addresses the owner and prefills name, email and message", () => {
    const url = buildMailto("kannemonimanasa72@gmail.com", {
      name: "Asha R",
      email: "asha@example.com",
      message: "Hello & welcome?",
    });
    expect(url.startsWith("mailto:kannemonimanasa72@gmail.com?subject=")).toBe(true);
    const query = new URLSearchParams(url.slice(url.indexOf("?") + 1));
    expect(query.get("subject")).toContain("Asha R");
    expect(query.get("body")).toContain("Hello & welcome?");
    expect(query.get("body")).toContain("asha@example.com");
  });

  it("rejects an empty message and an invalid email", () => {
    expect(contactSchema.safeParse({ name: "A", email: "a@b.co", message: " " }).success).toBe(
      false,
    );
    expect(contactSchema.safeParse({ name: "A", email: "nope", message: "Hi" }).success).toBe(
      false,
    );
  });
});