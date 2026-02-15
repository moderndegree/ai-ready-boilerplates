import { useState } from 'react';
import type { ExampleItem } from '../types';

/**
 * Hook for managing example items.
 *
 * This is a reference implementation demonstrating a feature-specific
 * hook pattern. In a real app, this would likely use TanStack Query
 * for server state management.
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { items, addItem, removeItem } = useExample();
 *   return <ExampleList items={items} onRemove={removeItem} />;
 * }
 * ```
 */
function useExample() {
  const [items, setItems] = useState<ExampleItem[]>([]);

  function addItem(title: string, description: string) {
    const newItem: ExampleItem = {
      id: crypto.randomUUID(),
      title,
      description,
      status: 'active',
      createdAt: new Date(),
    };
    setItems((prev) => [...prev, newItem]);
    return newItem;
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function updateStatus(id: string, status: ExampleItem['status']) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  }

  return {
    items,
    addItem,
    removeItem,
    updateStatus,
    isEmpty: items.length === 0,
    count: items.length,
  };
}

export { useExample };
