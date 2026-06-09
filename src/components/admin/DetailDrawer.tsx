import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

type Field = { label: string; value: string | number | null | undefined };

export function DetailDrawer({
  open,
  onOpenChange,
  title,
  fields,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: string;
  fields: Field[];
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>Full details</SheetDescription>
        </SheetHeader>
        <dl className="mt-6 space-y-4">
          {fields.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-1 break-words text-sm text-foreground">
                {f.value === null || f.value === undefined || f.value === ""
                  ? "—"
                  : String(f.value)}
              </dd>
            </div>
          ))}
        </dl>
      </SheetContent>
    </Sheet>
  );
}
