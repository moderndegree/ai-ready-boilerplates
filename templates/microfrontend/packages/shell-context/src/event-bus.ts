/**
 * Typed Event Bus for Cross-Remote Communication
 *
 * This event bus enables type-safe communication between remote microfrontends
 * through the host shell application.
 */

/**
 * Event types that can be emitted/subscribed to
 */
export interface EventMap {
	// User events
	"user:updated": { userId: string };
	"user:logout": undefined;

	// Theme events
	"theme:changed": { mode: "light" | "dark" };

	// Navigation events
	"navigation:changed": { path: string };

	// Data refresh events
	"data:refresh": { entity: string };

	// Custom events - remotes can extend this
	[key: string]: unknown;
}

/**
 * Event listener callback type
 */
type EventListener<T = unknown> = (data: T) => void;

/**
 * Event bus class
 */
class EventBus {
	private listeners: Map<string, Set<EventListener>> = new Map();

	/**
	 * Subscribe to an event
	 */
	on<K extends keyof EventMap>(
		event: K,
		listener: EventListener<EventMap[K]>,
	): () => void {
		const eventKey = event as string;
		if (!this.listeners.has(eventKey)) {
			this.listeners.set(eventKey, new Set());
		}

		const listeners = this.listeners.get(eventKey);
		if (listeners) {
			listeners.add(listener as EventListener);
		}

		// Return unsubscribe function
		return () => {
			this.off(event, listener);
		};
	}

	/**
	 * Unsubscribe from an event
	 */
	off<K extends keyof EventMap>(
		event: K,
		listener: EventListener<EventMap[K]>,
	): void {
		const eventKey = event as string;
		const eventListeners = this.listeners.get(eventKey);
		if (eventListeners) {
			eventListeners.delete(listener as EventListener);
			if (eventListeners.size === 0) {
				this.listeners.delete(eventKey);
			}
		}
	}

	/**
	 * Emit an event
	 */
	emit<K extends keyof EventMap>(event: K, data: EventMap[K]): void {
		const eventKey = event as string;
		const eventListeners = this.listeners.get(eventKey);
		if (eventListeners) {
			for (const listener of eventListeners) {
				try {
					listener(data);
				} catch (error) {
					console.error(
						`Error in event listener for "${String(event)}":`,
						error,
					);
				}
			}
		}
	}

	/**
	 * Subscribe to an event once (auto-unsubscribe after first call)
	 */
	once<K extends keyof EventMap>(
		event: K,
		listener: EventListener<EventMap[K]>,
	): () => void {
		const wrappedListener: EventListener<EventMap[K]> = (data) => {
			listener(data);
			this.off(event, wrappedListener);
		};

		return this.on(event, wrappedListener);
	}

	/**
	 * Clear all listeners for an event, or all events if no event specified
	 */
	clear(event?: keyof EventMap): void {
		if (event) {
			this.listeners.delete(event as string);
		} else {
			this.listeners.clear();
		}
	}

	/**
	 * Get count of listeners for an event
	 */
	listenerCount(event: keyof EventMap): number {
		return this.listeners.get(event as string)?.size ?? 0;
	}
}

// Export singleton instance
export const eventBus = new EventBus();

// Export type for extending event map in remote apps
export type { EventBus };
