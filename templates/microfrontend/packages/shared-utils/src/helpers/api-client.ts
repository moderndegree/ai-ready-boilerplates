import type { ApiResponse } from "@repo/shared-types";

/**
 * API client configuration
 */
interface ApiClientConfig {
	baseUrl: string;
	headers?: Record<string, string>;
	timeout?: number;
}

/**
 * Request options
 */
interface RequestOptions extends RequestInit {
	timeout?: number;
}

/**
 * API client error class
 */
export class ApiError extends Error {
	constructor(
		message: string,
		public status: number,
		public response?: unknown,
	) {
		super(message);
		this.name = "ApiError";
	}
}

/**
 * Simple API client with timeout support
 */
export class ApiClient {
	private config: Required<ApiClientConfig>;

	constructor(config: ApiClientConfig) {
		this.config = {
			baseUrl: config.baseUrl,
			headers: config.headers || {},
			timeout: config.timeout || 30000,
		};
	}

	/**
	 * Make a fetch request with timeout
	 */
	private async fetchWithTimeout(
		url: string,
		options: RequestOptions = {},
	): Promise<Response> {
		const { timeout = this.config.timeout, ...fetchOptions } = options;

		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), timeout);

		try {
			const response = await fetch(url, {
				...fetchOptions,
				signal: controller.signal,
				headers: {
					"Content-Type": "application/json",
					...this.config.headers,
					...fetchOptions.headers,
				},
			});

			clearTimeout(timeoutId);
			return response;
		} catch (error) {
			clearTimeout(timeoutId);
			if (error instanceof Error && error.name === "AbortError") {
				throw new ApiError("Request timeout", 408);
			}
			throw error;
		}
	}

	/**
	 * Make a GET request
	 */
	async get<T>(
		path: string,
		options?: RequestOptions,
	): Promise<ApiResponse<T>> {
		const url = `${this.config.baseUrl}${path}`;
		const response = await this.fetchWithTimeout(url, {
			...options,
			method: "GET",
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			throw new ApiError(
				errorData.message || "Request failed",
				response.status,
				errorData,
			);
		}

		const data = await response.json();
		return {
			data,
			status: response.status,
		};
	}

	/**
	 * Make a POST request
	 */
	async post<T>(
		path: string,
		body?: unknown,
		options?: RequestOptions,
	): Promise<ApiResponse<T>> {
		const url = `${this.config.baseUrl}${path}`;
		const response = await this.fetchWithTimeout(url, {
			...options,
			method: "POST",
			body: body ? JSON.stringify(body) : undefined,
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			throw new ApiError(
				errorData.message || "Request failed",
				response.status,
				errorData,
			);
		}

		const data = await response.json();
		return {
			data,
			status: response.status,
		};
	}

	/**
	 * Make a PUT request
	 */
	async put<T>(
		path: string,
		body?: unknown,
		options?: RequestOptions,
	): Promise<ApiResponse<T>> {
		const url = `${this.config.baseUrl}${path}`;
		const response = await this.fetchWithTimeout(url, {
			...options,
			method: "PUT",
			body: body ? JSON.stringify(body) : undefined,
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			throw new ApiError(
				errorData.message || "Request failed",
				response.status,
				errorData,
			);
		}

		const data = await response.json();
		return {
			data,
			status: response.status,
		};
	}

	/**
	 * Make a DELETE request
	 */
	async delete<T>(
		path: string,
		options?: RequestOptions,
	): Promise<ApiResponse<T>> {
		const url = `${this.config.baseUrl}${path}`;
		const response = await this.fetchWithTimeout(url, {
			...options,
			method: "DELETE",
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			throw new ApiError(
				errorData.message || "Request failed",
				response.status,
				errorData,
			);
		}

		const data = await response.json();
		return {
			data,
			status: response.status,
		};
	}
}

/**
 * Create an API client instance
 */
export function createApiClient(config: ApiClientConfig): ApiClient {
	return new ApiClient(config);
}
