
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

import type {
  ApiRequestOptions,
  ApiResponse,
  ApiErrorResponse,
  QueryParams,
} from "../types/api";

let refreshPromise: Promise<void> | null = null;

let sessionVersion = 0;

// ==========================================
// URL BUILDER
// ==========================================

function buildUrl(
  endpoint: string,
  params?: QueryParams
): string {
  if (
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//") ||
    endpoint.includes("\\") ||
    endpoint.includes("?") ||
    endpoint.includes("#")
  ) {
    throw new ApiError(0, "Invalid API endpoint.");
  }

  const url = new URL(
    `${env.API_BASE_URL}${endpoint}`
  );

  const base = new URL(env.API_BASE_URL);

  if (
    url.origin !== base.origin ||
    !url.pathname.startsWith(
      `${base.pathname.replace(/\/+$/, "")}/`
    )
  ) {
    throw new ApiError(0, "Invalid API URL.");
  }

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (
        value === undefined ||
        value === null ||
        value === ""
      ) {
        return;
      }

      if (Array.isArray(value)) {
        if (value.length > 0) {
          url.searchParams.set(key, value.join(","));
        }
      } else {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

// ==========================================
// RESPONSE PARSER
// ==========================================

async function parseResponse(
  response: Response
): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// ==========================================
// CORE HTTP REQUEST
// ==========================================

async function executeRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<ApiResponse<T>> {
  const {
    method = "GET",
    body,
    params,
    headers,
    signal,
    timeout = env.API_TIMEOUT,
  } = options;

  if (signal?.aborted) {
    throw new DOMException(
      "Request cancelled.",
      "AbortError"
    );
  }

  if (
    !Number.isFinite(timeout) ||
    timeout <= 0
  ) {
    throw new ApiError(0, "Invalid request timeout.");
  }

  const url = buildUrl(endpoint, params);

  const controller = new AbortController();

  let timedOut = false;

  const cancelRequest = () => {
    controller.abort();
  };

  signal?.addEventListener(
    "abort",
    cancelRequest,
    { once: true }
  );

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeout);

  try {
    const requestHeaders = new Headers(headers);

    requestHeaders.set("Accept", "application/json");

    let requestBody: BodyInit | undefined;

    if (body !== undefined) {
      if (body instanceof FormData) {
        requestBody = body;

        requestHeaders.delete("Content-Type");
      } else {
        requestHeaders.set(
          "Content-Type",
          "application/json"
        );

        requestBody = JSON.stringify(body);
      }
    }

    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: requestBody,
      credentials: "include",
      signal: controller.signal,
      redirect: "error",
    });

    const payload = await parseResponse(response);

    if (!response.ok) {
      const errorData =
        payload as Partial<ApiErrorResponse> | null;

      throw new ApiError(
        response.status,
        typeof errorData?.message === "string"
          ? errorData.message
          : `Request failed with status ${response.status}`,
        Array.isArray(errorData?.errors)
          ? errorData.errors
          : []
      );
    }

    if (
      typeof payload !== "object" ||
      payload === null ||
      !("success" in payload) ||
      payload.success !== true ||
      !("statusCode" in payload) ||
      payload.statusCode !== response.status ||
      !("message" in payload) ||
      typeof payload.message !== "string" ||
      !("data" in payload)
    ) {
      throw new ApiError(
        response.status,
        "Invalid response received from the server."
      );
    }

    return payload as ApiResponse<T>;
  } catch (error) {
    if (signal?.aborted) {
      throw new DOMException(
        "Request cancelled.",
        "AbortError"
      );
    }

    if (timedOut) {
      throw new ApiError(
        408,
        "Request timed out. Please try again."
      );
    }

    if (error instanceof ApiError) {
      throw error;
    }

    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      throw error;
    }

    throw new ApiError(
      0,
      "Unable to complete the request. Check your connection and server status."
    );
  } finally {
    clearTimeout(timeoutId);

    signal?.removeEventListener(
      "abort",
      cancelRequest
    );
  }
}

// ==========================================
// AUTHENTICATION TOKEN REFRESH
// ==========================================

function refreshSession(): Promise<void> {
  if (!refreshPromise) {
    refreshPromise = executeRequest<null>(
      "/auth/refresh",
      {
        method: "POST",
        retryOnUnauthorized: false,
      }
    )
      .then(() => {
        sessionVersion += 1;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

// ==========================================
// REQUEST WITH AUTHENTICATION RECOVERY
// ==========================================

async function request<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<ApiResponse<T>> {
  const versionAtStart = sessionVersion;

  try {
    return await executeRequest<T>(
      endpoint,
      options
    );
  } catch (error) {
    const excludedEndpoints = [
      "/auth/login",
      "/auth/register",
      "/auth/refresh",
      "/auth/logout",
    ];

    const shouldRefresh =
      error instanceof ApiError &&
      error.isUnauthorized &&
      options.retryOnUnauthorized === true &&
      !excludedEndpoints.includes(endpoint) &&
      !options.signal?.aborted;

    if (!shouldRefresh) {
      throw error;
    }

    if (versionAtStart === sessionVersion) {
      await refreshSession();
    }

    // Retry only once after a successful refresh.
    return executeRequest<T>(endpoint, {
      ...options,
      retryOnUnauthorized: false,
    });
  }
}

// ==========================================
// PUBLIC API CLIENT
// ==========================================

type RequestOptions = Omit<
  ApiRequestOptions,
  "method" | "body"
>;

export const apiClient = {
  get<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      ...options,
      method: "GET",
    });
  },

  post<T>(
    endpoint: string,
    body?: unknown,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      ...options,
      method: "POST",
      body,
    });
  },

  put<T>(
    endpoint: string,
    body?: unknown,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      ...options,
      method: "PUT",
      body,
    });
  },

  patch<T>(
    endpoint: string,
    body?: unknown,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body,
    });
  },

  delete<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return request<T>(endpoint, {
      ...options,
      method: "DELETE",
    });
  },
};
