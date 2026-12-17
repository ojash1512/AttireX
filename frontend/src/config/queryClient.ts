
import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../utils/ApiError";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,

      gcTime: 30 * 60 * 1000,

      refetchOnWindowFocus: true,

      refetchOnReconnect: true,

      refetchOnMount: true,

      retry: (failureCount, error) => {
        if (
          error instanceof Error &&
          error.name === "AbortError"
        ) {
          return false;
        }

        if (error instanceof ApiError) {
          const status = error.statusCode;

          if (
            status >= 400 &&
            status < 500 &&
            status !== 408
          ) {
            return false;
          }
        }

        return failureCount < 2;
      },

      retryDelay: (attemptIndex) =>
        Math.min(
          1000 * 2 ** attemptIndex,
          10000
        ),
    },

    mutations: {
      retry: false,
    },
  },
});
