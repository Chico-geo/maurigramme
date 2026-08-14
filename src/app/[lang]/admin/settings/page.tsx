import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { getSetting } from "@/lib/services/settings-catalog";
import { updateSettingsAction } from "@/lib/admin/settings-actions";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/settings">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.settings.title} — ${dict.admin.title}` };
}

export default async function AdminSettingsPage(
  props: PageProps<"/[lang]/admin/settings">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);
  const maintenance = await getSetting("maintenance_mode");

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-bold">{dict.admin.settings.title}</h1>

      <Card variant="outlined" padding="md">
        <form action={updateSettingsAction} className="space-y-4">
          <label className="flex items-center gap-2.5 text-sm text-text-primary">
            <input
              type="checkbox"
              name="maintenanceMode"
              defaultChecked={maintenance?.value === true}
              className="size-4 rounded-sm border-border-strong accent-accent-premium"
            />
            {dict.admin.settings.maintenanceMode}
          </label>

          <Button type="submit" size="sm">
            {dict.admin.actions.save}
          </Button>
        </form>
      </Card>
    </div>
  );
}
