import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { ZodError } from "zod";
import { createTestDb, applyMigrations } from "@/lib/test/db";
import { NotFoundError } from "@/lib/errors";
import {
  listServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} from "@/lib/services/service-catalog";

const { prisma: db, migrationsDir, migrationFolders } = createTestDb();

beforeAll(async () => {
  await applyMigrations(db, migrationsDir, migrationFolders);
});

afterAll(async () => {
  await db.$disconnect();
});

describe("service-catalog", () => {
  it("creates a service (CRUD: create)", async () => {
    const service = await createService(
      {
        slug: "brand-identity",
        icon: "identity",
        title: "الهوية البصرية",
        summary: "نبني هوية بصرية متكاملة تناسب علامتك التجارية.",
        deliverables: ["الشعار", "دليل الهوية"],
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
      data: { serviceId: service.id, tier: "ESSENTIAL", features: ["أ", "ب"] },
    });

    const found = await getServiceBySlug("brand-identity", db);

    expect(found.title).toBe("الهوية البصرية");
    expect(found.packages).toHaveLength(1);
    expect(found.packages[0].tier).toBe("ESSENTIAL");
  });

  it("throws NotFoundError for an unknown slug (error handling)", async () => {
    await expect(getServiceBySlug("does-not-exist", db)).rejects.toThrow(NotFoundError);
  });

  it("updates a service (CRUD: update)", async () => {
    const updated = await updateService("brand-identity", { title: "الهوية البصرية والتصميم" }, db);
    expect(updated.title).toBe("الهوية البصرية والتصميم");
  });

  it("throws NotFoundError updating an unknown slug (error handling)", async () => {
    await expect(
      updateService("does-not-exist", { title: "عنوان صالح" }, db),
    ).rejects.toThrow(NotFoundError);
  });

  it("excludes unpublished services from the public list by default", async () => {
    await createService(
      {
        slug: "draft-service",
        icon: "software",
        title: "قيد المسودة",
        summary: "خدمة غير منشورة بعد لاختبار التصفية.",
        deliverables: ["أ"],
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
