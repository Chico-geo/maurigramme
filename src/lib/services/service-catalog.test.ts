import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { ZodError } from "zod";
import type { PrismaClient } from "@prisma/client";
import {
  createTestDb,
  applyMigrations,
  dropTestSchema,
  hasTestDatabase,
} from "@/lib/test/db";
import { NotFoundError } from "@/lib/errors";
import {
  listServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} from "@/lib/services/service-catalog";

// Built in beforeAll, not at module scope: without TEST_DATABASE_URL,
// createTestDb throws, and a throw during import fails the file rather than
// skipping it. These hooks are module-scoped and run even when the suite is
// skipped, hence the guard inside each.
let db: PrismaClient;
let schema: string;

beforeAll(async () => {
  if (!hasTestDatabase) return;
  const t = createTestDb();
  db = t.prisma;
  schema = t.schema;
  await applyMigrations(db, t.migrationsDir, t.migrationFolders, schema);
});

afterAll(async () => {
  if (!hasTestDatabase) return;
  await dropTestSchema(db, schema);
  await db.$disconnect();
});

describe.skipIf(!hasTestDatabase)("service-catalog", () => {
  it("creates a service (CRUD: create)", async () => {
    const service = await createService(
      {
        slug: "brand-identity",
        icon: "identity",
        title: "Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ø¨ØµØ±ÙŠØ©",
        summary: "Ù†Ø¨Ù†ÙŠ Ù‡ÙˆÙŠØ© Ø¨ØµØ±ÙŠØ© Ù…ØªÙƒØ§Ù…Ù„Ø© ØªÙ†Ø§Ø³Ø¨ Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©.",
        deliverables: ["Ø§Ù„Ø´Ø¹Ø§Ø±", "Ø¯Ù„ÙŠÙ„ Ø§Ù„Ù‡ÙˆÙŠØ©"],
      },
      db,
    );

    expect(service.slug).toBe("brand-identity");
    expect(service.published).toBe(true); // schema default
  });

  it("rejects invalid input before it reaches the database (validation)", async () => {
    await expect(
      createService(
        { slug: "Not A Slug", icon: "x", title: "a", summary: "short", deliverables: [] },
        db,
      ),
    ).rejects.toThrow(ZodError);
  });

  it("reads a service by slug with its relations (CRUD: read, database relations)", async () => {
    const service = await getServiceBySlug("brand-identity", db);
    await db.servicePackage.create({
      data: { serviceId: service.id, tier: "ESSENTIAL", features: ["Ø£", "Ø¨"] },
    });

    const found = await getServiceBySlug("brand-identity", db);

    expect(found.title).toBe("Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ø¨ØµØ±ÙŠØ©");
    expect(found.packages).toHaveLength(1);
    expect(found.packages[0].tier).toBe("ESSENTIAL");
  });

  it("throws NotFoundError for an unknown slug (error handling)", async () => {
    await expect(getServiceBySlug("does-not-exist", db)).rejects.toThrow(NotFoundError);
  });

  it("updates a service (CRUD: update)", async () => {
    const updated = await updateService("brand-identity", { title: "Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ø¨ØµØ±ÙŠØ© ÙˆØ§Ù„ØªØµÙ…ÙŠÙ…" }, db);
    expect(updated.title).toBe("Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ø¨ØµØ±ÙŠØ© ÙˆØ§Ù„ØªØµÙ…ÙŠÙ…");
  });

  it("throws NotFoundError updating an unknown slug (error handling)", async () => {
    await expect(
      updateService("does-not-exist", { title: "Ø¹Ù†ÙˆØ§Ù† ØµØ§Ù„Ø­" }, db),
    ).rejects.toThrow(NotFoundError);
  });

  it("excludes unpublished services from the public list by default", async () => {
    await createService(
      {
        slug: "draft-service",
        icon: "software",
        title: "Ù‚ÙŠØ¯ Ø§Ù„Ù…Ø³ÙˆØ¯Ø©",
        summary: "Ø®Ø¯Ù…Ø© ØºÙŠØ± Ù…Ù†Ø´ÙˆØ±Ø© Ø¨Ø¹Ø¯ Ù„Ø§Ø®ØªØ¨Ø§Ø± Ø§Ù„ØªØµÙÙŠØ©.",
        deliverables: ["Ø£"],
        published: false,
      },
      db,
    );

    const publicList = await listServices({}, db);
    const fullList = await listServices({ includeUnpublished: true }, db);

    expect(publicList.some((s) => s.slug === "draft-service")).toBe(false);
    expect(fullList.some((s) => s.slug === "draft-service")).toBe(true);
  });

  it("deletes a service (CRUD: delete)", async () => {
    await deleteService("draft-service", db);
    await expect(getServiceBySlug("draft-service", db)).rejects.toThrow(NotFoundError);
  });

  it("throws NotFoundError deleting an unknown slug (error handling)", async () => {
    await expect(deleteService("does-not-exist", db)).rejects.toThrow(NotFoundError);
  });
});
