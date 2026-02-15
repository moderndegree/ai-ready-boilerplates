/**
 * Types for the Example feature module.
 */

interface ExampleItem {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: Date;
}

export type { ExampleItem };
