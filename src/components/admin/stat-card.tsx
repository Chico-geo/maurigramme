import { Card } from "@/components/ui/card";

export function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <Card variant="outlined" padding="md">
      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-2 font-mono text-2xl text-text-primary">{value}</p>
    </Card>
  );
}
