/**
 * Development seed data. Real content is reused where it exists — services,
 * FAQ and category labels are copied straight from `src/content/`, the same
 * copy already public on the site — so the database never invents facts
 * about MAURIGRAMME itself (ADR-009).
 *
 * What *is* fabricated here is clearly transactional test fixture data
 * (sample users, an order, a project request, a message) that exists only
 * to exercise CRUD and relations in this environment — nothing on the
 * public site reads these tables yet (content migration is later in
 * Phase 08), so none of it can leak as fake social proof.
 */
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "../src/lib/password";
import { services } from "../src/content/services";
import { portfolioCategories } from "../src/content/showcase";
import { softwareCategories } from "../src/content/software";
import { faq } from "../src/content/homepage";
import ar from "../src/i18n/dictionaries/ar.json";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

function slugify(input: string) {
  return input
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// The portfolio categories in `showcase.ts` are display strings only (no
// stable key) — English slugs are assigned here, once, for the database.
const portfolioSlugs: Record<string, string> = {
  "الهوية البصرية": "brand-identity",
  الشعارات: "logos",
  الفيديو: "video",
  "التصميم الجرافيكي": "graphic-design",
  المواقع: "web",
  الموشن: "motion",
  التقنية: "technology",
};

async function main() {
  console.log("Seeding…");

  // Real credential, read from the environment — never hardcoded in source
  // (this file is committed). Falls back to a placeholder dev account when
  // unset, e.g. on a fresh clone before `.env.local` is filled in.
  //
  // That fallback is safe on a laptop and dangerous anywhere else: both
  // values are readable by anyone with the repository, so seeding a real
  // database without setting them would silently create an administrator
  // whose password is public. The convenience is worth keeping for local
  // work; it just must not survive contact with production.
  if (
    process.env.NODE_ENV === "production" &&
    !(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD)
  ) {
    throw new Error(
      "Refusing to seed: ADMIN_EMAIL and ADMIN_PASSWORD must be set in " +
        "production. The development fallback credentials are committed to " +
        "this repository and would create a publicly-known admin account.",
    );
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@maurigramme.mr";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash: await hashPassword(adminPassword) },
    create: {
      name: "مدير النظام",
      email: adminEmail,
      passwordHash: await hashPassword(adminPassword),
      role: "ADMIN",
    },
  });

  // Optional second admin — only seeded if both env vars are set.
  if (process.env.ADMIN_EMAIL_2 && process.env.ADMIN_PASSWORD_2) {
    await prisma.user.upsert({
      where: { email: process.env.ADMIN_EMAIL_2 },
      update: { passwordHash: await hashPassword(process.env.ADMIN_PASSWORD_2) },
      create: {
        name: "مدير النظام",
        email: process.env.ADMIN_EMAIL_2,
        passwordHash: await hashPassword(process.env.ADMIN_PASSWORD_2),
        role: "ADMIN",
      },
    });
  }

  const customer = await prisma.user.upsert({
    where: { email: "customer@example.com" },
    update: {},
    create: {
      name: "عميل تجريبي",
      email: "customer@example.com",
      passwordHash: await hashPassword("ChangeMe123!"),
      role: "CUSTOMER",
      phone: "22232402099",
    },
  });

  for (const [i, service] of services.ar.entries()) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: {
        slug: service.slug,
        icon: service.icon,
        title: service.title,
        summary: service.summary,
        deliverables: service.deliverables,
        packages: {
          create: (["ESSENTIAL", "PROFESSIONAL", "CUSTOM"] as const).map((tier) => ({
            tier,
            features: service.deliverables,
          })),
        },
      },
    });
    void i;
  }

  for (const [i, label] of portfolioCategories.entries()) {
    await prisma.portfolioCategory.upsert({
      where: { slug: portfolioSlugs[label] ?? slugify(label) },
      update: {},
      create: { slug: portfolioSlugs[label] ?? slugify(label), name: label, order: i },
    });
  }

  for (const [i, key] of softwareCategories.entries()) {
    await prisma.softwareCategory.upsert({
      where: { slug: key },
      update: {},
      create: { slug: key, name: ar.software.categories[key], order: i },
    });
  }

  for (const item of faq.ar) {
    const existing = await prisma.fAQ.findFirst({ where: { question: item.question } });
    if (!existing) {
      await prisma.fAQ.create({ data: { question: item.question, answer: item.answer } });
    }
  }

  // --- Transactional test fixtures (dev/testing only, see file header) ---

  const webDevService = await prisma.service.findUniqueOrThrow({
    where: { slug: "web-development" },
  });
  const professionalPackage = await prisma.servicePackage.findFirstOrThrow({
    where: { serviceId: webDevService.id, tier: "PROFESSIONAL" },
  });

  const order = await prisma.order.upsert({
    where: { orderNumber: "TEST-0001" },
    update: {},
    create: {
      orderNumber: "TEST-0001",
      userId: customer.id,
      status: "IN_PROGRESS",
      items: {
        create: [
          {
            type: "SERVICE_PACKAGE",
            serviceId: webDevService.id,
            servicePackageId: professionalPackage.id,
            unitPrice: 250_000,
            subtotal: 250_000,
          },
        ],
      },
      payments: {
        create: [{ provider: "BANK_TRANSFER", status: "PAID", amount: 250_000 }],
      },
    },
  });

  await prisma.projectRequest.upsert({
    where: { id: "seed-request-1" },
    update: {},
    create: {
      id: "seed-request-1",
      fullName: "عميل تجريبي",
      email: "customer@example.com",
      phone: "22232402099",
      serviceId: webDevService.id,
      projectType: "ecommerce",
      budget: "150k-300k",
      deadline: "within-month",
      description: "بيانات تجريبية لاختبار نموذج طلب المشروع في بيئة التطوير.",
      userId: customer.id,
      status: "CONTACTED",
    },
  });

  const existingMessage = await prisma.message.findFirst({ where: { email: "visitor@example.com" } });
  if (!existingMessage) {
    await prisma.message.create({
      data: {
        name: "زائر تجريبي",
        email: "visitor@example.com",
        body: "رسالة تجريبية لاختبار نموذج التواصل في بيئة التطوير.",
      },
    });
  }

  await prisma.siteSetting.upsert({
    where: { key: "maintenance_mode" },
    update: {},
    create: { key: "maintenance_mode", value: false },
  });

  console.log(`Seeded: admin=${admin.email}, customer=${customer.email}, order=${order.orderNumber}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
