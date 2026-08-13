import { Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { controlClasses } from "@/components/ui/input";

/** A plain GET form — filtering is navigation, not client state. */
export function SearchBox({
  action,
  defaultValue,
  placeholder,
  extraFields,
}: {
  action: string;
  defaultValue?: string;
  placeholder: string;
  /** Other active filters, preserved as hidden fields on submit. */
  extraFields?: Record<string, string | undefined>;
}) {
  return (
    <form method="get" action={action} className="relative max-w-sm flex-1">
      {Object.entries(extraFields ?? {}).map(
        ([name, value]) =>
          value && <input key={name} type="hidden" name={name} value={value} />,
      )}
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-4 text-text-subtle"
      />
      <input
        type="search"
        name="q"
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(controlClasses, "h-10 ps-9.5")}
      />
    </form>
  );
}
