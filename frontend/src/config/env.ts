
interface EnvironmentConfig {
  readonly API_BASE_URL: string;
  readonly API_TIMEOUT: number;
  readonly APP_NAME: string;
  readonly IS_DEVELOPMENT: boolean;
  readonly IS_PRODUCTION: boolean;
}

function getApiBaseUrl(): string {
  const value = import.meta.env.VITE_API_BASE_URL?.trim();

  if (!value) {
    throw new Error(
      "VITE_API_BASE_URL is missing. Check your .env file."
    );
  }

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error("VITE_API_BASE_URL must be a valid URL.");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error(
      "VITE_API_BASE_URL must use HTTP or HTTPS."
    );
  }

  if (
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "VITE_API_BASE_URL contains unsupported URL components."
    );
  }

  if (import.meta.env.PROD && url.protocol !== "https:") {
    throw new Error(
      "Production API requests must use HTTPS."
    );
  }

  return value.replace(/\/+$/, "");
}

function getApiTimeout(): number {
  const value = Number(
    import.meta.env.VITE_API_TIMEOUT ?? 15000
  );

  if (
    !Number.isInteger(value) ||
    value < 1000 ||
    value > 60000
  ) {
    throw new Error(
      "VITE_API_TIMEOUT must be between 1000 and 60000 milliseconds."
    );
  }

  return value;
}

export const env: EnvironmentConfig = Object.freeze({
  API_BASE_URL: getApiBaseUrl(),

  API_TIMEOUT: getApiTimeout(),

  APP_NAME:
    import.meta.env.VITE_APP_NAME?.trim() || "AttireX",

  IS_DEVELOPMENT: import.meta.env.DEV,

  IS_PRODUCTION: import.meta.env.PROD,
});
