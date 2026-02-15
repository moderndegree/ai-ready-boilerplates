/**
 * Resilient remote loading with retry logic
 * Prevents the entire app from crashing if a remote fails to load
 */

interface LoadRemoteOptions {
  maxRetries?: number;
  retryDelay?: number;
  timeout?: number;
}

const defaultOptions: Required<LoadRemoteOptions> = {
  maxRetries: 3,
  retryDelay: 1000,
  timeout: 10000,
};

/**
 * Load a remote module with retry logic and timeout
 */
export async function resilientLoad<T>(
  loader: () => Promise<T>,
  options: LoadRemoteOptions = {}
): Promise<T> {
  const opts = { ...defaultOptions, ...options };
  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    try {
      // Create timeout promise
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Remote load timeout')), opts.timeout);
      });

      // Race between load and timeout
      const result = await Promise.race([loader(), timeoutPromise]);
      return result;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.warn(`Remote load attempt ${attempt + 1} failed:`, lastError);

      // Don't wait after last attempt
      if (attempt < opts.maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, opts.retryDelay));
      }
    }
  }

  throw lastError || new Error('Remote load failed');
}

/**
 * Fallback component for failed remote loads
 */
export function RemoteLoadFallback({ remoteName }: { remoteName: string }) {
  return (
    <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8">
      <div className="text-center">
        <h3 className="mb-2 text-lg font-semibold text-gray-900">
          Remote '{remoteName}' Unavailable
        </h3>
        <p className="text-sm text-gray-600">
          The remote application could not be loaded. Please try again later.
        </p>
      </div>
    </div>
  );
}
