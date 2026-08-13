import type { NextRequest } from "next/server";
import { withErrorHandling, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/authz";
import { listServices, createService } from "@/lib/services/service-catalog";

export async function GET() {
  return withErrorHandling(async () => {
    const services = await listServices();
    return apiSuccess(services);
  });
}

export async function POST(request: NextRequest) {
  return withErrorHandling(async () => {
    await requireAdmin();
    const body = await request.json();
    const service = await createService(body);
    return apiSuccess(service, 201);
  });
}
