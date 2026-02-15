import { cn } from '@repo/shared-ui';
import type { ExampleItem } from '../types';

interface ExampleCardProps {
  item: ExampleItem;
  onRemove?: (id: string) => void;
  className?: string;
}

/**
 * A card component for displaying an example item.
 *
 * Demonstrates the pattern for feature-specific components:
 * - Lives in `features/example/components/`
 * - Uses shared utilities (`cn` from `@/lib/utils`)
 * - Types come from the feature's own `types.ts`
 * - Exported via the feature barrel (`features/example/index.ts`)
 */
function ExampleCard({ item, onRemove, className }: ExampleCardProps) {
  const statusColors: Record<ExampleItem['status'], string> = {
    active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  };

  return (
    <div className={cn('rounded-lg border bg-card p-4 shadow-sm', className)}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-card-foreground">{item.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
        </div>
        <span
          className={cn('rounded-full px-2 py-1 text-xs font-medium', statusColors[item.status])}
        >
          {item.status}
        </span>
      </div>
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="mt-3 text-sm text-destructive hover:underline"
        >
          Remove
        </button>
      )}
    </div>
  );
}

export { ExampleCard };
