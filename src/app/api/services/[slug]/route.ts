import type { NextRequest } from "next/server";
import { withErrorHandling, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/authz";
import { getServiceBySlug, updateService, deleteService } from "@/lib/services/service-catalog";

export async function GET(_request: NextRequest, ctx: RouteContext<"/api/services/[slug]">) {
  return withErrorHandling(async () => {
    const { slug } = await ctx.params;
    const service = await getServiceBySlug(slug);
    return apiSuccess(service);
  });
}

export async function PATCH(request: NextRequest, ctx: RouteContext<"/api/services/[slug]">) {
  return withErrorHandling(async () => {
    await requireAdmin();
    const { slug } = await ctx.params;
    const body = await request.json();
    const service = await updateService(slug, body);
    return apiSuccess(service);
  });
}

export async function DELETE(_request: NextRequest, ctx: RouteContext<"/api/services/[slug]">) {
  return withErrorHandling(async () => {
    await requireAdmin();
    const { slug } = await ctx.params;
    await deleteService(slug);
    return apiSuccess({ deleted: true });
  });
}
