import Link from "next/link";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
};

export function EmptyState({ title, description, actionLabel, onAction, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start justify-center rounded-3xl border border-hairline bg-paper px-6 py-14 md:px-10">
      <p className="text-display-s text-balance">{title}</p>
      <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" className="mt-6">
          {actionLabel}
        </Button>
      )}
      {actionLabel && actionHref && !onAction && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
