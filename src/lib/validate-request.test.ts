import { describe, expect, it } from "vitest";
import {
  requestSchema,
  validateFileShape,
  validateFileContents,
  sanitizeFileName,
} from "@/lib/validate-request";

const validInput = {
  fullName: "أحمد ولد محمد",
  email: "ahmed@example.com",
  phone: "22232402012",
  service: "web-development",
  projectType: "ecommerce",
  budget: "150k-300k",
  deadline: "within-month",
  description:
    "نحتاج متجراً إلكترونياً كاملاً لبيع منتجاتنا المحلية عبر الإنترنت.",
};

describe("requestSchema", () => {
  it("accepts a fully valid submission", () => {
    expect(requestSchema.safeParse(validInput).success).toBe(true);
  });

  it("rejects an unknown service slug — checked against the live catalogue, not an enum", () => {
    const result = requestSchema.safeParse({
      ...validInput,
      service: "not-a-real-service",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a description that's too short", () => {
    const result = requestSchema.safeParse({
      ...validInput,
      description: "قصير",
    });
    expect(result.success).toBe(false);
  });
});

describe("file validation", () => {
  it("rejects a file over the size limit by shape alone", () => {
    const big = new File([new Uint8Array(11 * 1024 * 1024)], "big.pdf", {
      type: "application/pdf",
    });
    expect(validateFileShape(big)).toBe("fileTooLarge");
  });

  it("rejects an unsupported extension by shape alone", () => {
    const exe = new File([new Uint8Array(10)], "installer.exe");
    expect(validateFileShape(exe)).toBe("fileType");
  });

  it("rejects a file whose header doesn't match its extension — never trusts a renamed file", async () => {
    // Plain text bytes, but named and declared as a PDF.
    const fakePdf = new File(
      [new TextEncoder().encode("just some text, not a pdf")],
      "resume.pdf",
      {
        type: "application/pdf",
      },
    );
    expect(await validateFileContents(fakePdf)).toBe("fileType");
  });

  it("accepts a file whose header genuinely matches a PDF signature", async () => {
    const realPdf = new File(
      [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34])],
      "brief.pdf",
      {
        type: "application/pdf",
      },
    );
    expect(await validateFileContents(realPdf)).toBeNull();
  });
});

describe("sanitizeFileName", () => {
  it("strips path separators and unsafe characters from an untrusted filename", () => {
    const safe = sanitizeFileName("../../etc/passwd<script>.pdf");
    expect(safe).not.toContain("/");
    expect(safe).not.toContain("<");
    expect(safe.endsWith(".pdf")).toBe(true);
  });

  it("always appends a random suffix, so two uploads of the same name never collide", () => {
    const a = sanitizeFileName("brief.pdf");
    const b = sanitizeFileName("brief.pdf");
    expect(a).not.toBe(b);
  });
});

describe("project enquiry safeguards", () => {
  it("requires a usable contact method", () => {
    expect(
      requestSchema.safeParse({ ...validInput, email: "", phone: "" }).success,
    ).toBe(false);
    expect(requestSchema.safeParse({ ...validInput, email: "" }).success).toBe(
      true,
    );
    expect(requestSchema.safeParse({ ...validInput, phone: "" }).success).toBe(
      true,
    );
    expect(
      requestSchema.safeParse({ ...validInput, email: "", phone: "abcdef" })
        .success,
    ).toBe(false);
  });
  it("keeps website types out of unrelated requests", () => {
    const design = { ...validInput, service: "brand-identity" };
    expect(requestSchema.safeParse(design).success).toBe(false);
    for (const projectType of ["service", "other"]) {
      expect(requestSchema.safeParse({ ...design, projectType }).success).toBe(
        true,
      );
    }
  });
  it("rejects the first byte over the two MiB cap", () => {
    const pdf = (n: number) =>
      new File([new Uint8Array(n)], "sample.pdf", { type: "application/pdf" });
    expect(validateFileShape(pdf(2097152))).toBeNull();
    expect(validateFileShape(pdf(2097153))).toBe("fileTooLarge");
  });
});
