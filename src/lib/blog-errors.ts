import { isHttpError } from "@sanity/client";

export const BLOG_UNAVAILABLE_MESSAGE =
  "The blog is temporarily unavailable. Please try again in a moment.";

const TEMPORARY_ERROR_CODES = new Set([
  "ABORT_ERR",
  "EAI_AGAIN",
  "ECONNREFUSED",
  "ECONNRESET",
  "ENOTFOUND",
  "ETIMEDOUT",
  "UND_ERR_BODY_TIMEOUT",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_HEADERS_TIMEOUT",
]);

export class BlogTemporarilyUnavailableError extends Error {
  constructor() {
    super(BLOG_UNAVAILABLE_MESSAGE);
    this.name = "BlogTemporarilyUnavailableError";
  }
}

export function isBlogTemporarilyUnavailableError(error: unknown): boolean {
  return (
    error instanceof BlogTemporarilyUnavailableError ||
    (error instanceof Error &&
      (error.name === "BlogTemporarilyUnavailableError" ||
        error.message === BLOG_UNAVAILABLE_MESSAGE))
  );
}

export function blogErrorHeaders(status: string): Record<string, string> | undefined {
  if (status === "error" || status === "notFound") {
    return { "Cache-Control": "no-store" };
  }
  return undefined;
}

export function throwBlogFetchError(error: unknown, scope: string): never {
  logBlogSanityError(scope, error);
  if (isTemporarySanityFailure(error)) {
    throw new BlogTemporarilyUnavailableError();
  }
  throw error instanceof Error ? error : new Error("Unexpected blog application error");
}

function isTemporarySanityFailure(error: unknown): boolean {
  if (isHttpError(error)) {
    return error.statusCode === 408 || error.statusCode === 429 || error.statusCode >= 500;
  }

  const codes = collectErrorCodes(error);
  if (codes.some((code) => TEMPORARY_ERROR_CODES.has(code))) {
    return true;
  }

  if (!(error instanceof Error)) {
    return false;
  }

  if (error.name === "AbortError" || error.name === "TimeoutError") {
    return true;
  }

  const message = error.message.toLowerCase();
  return (
    message.includes("timeout") ||
    message.includes("timed out") ||
    message.includes("network") ||
    message.includes("fetch failed") ||
    message.includes("socket hang up") ||
    message.includes("econnrefused") ||
    message.includes("enotfound") ||
    message.includes("econnreset")
  );
}

function collectErrorCodes(error: unknown): string[] {
  const codes: string[] = [];
  let current: unknown = error;
  for (let depth = 0; depth < 3 && current && typeof current === "object"; depth += 1) {
    if ("code" in current && current.code != null) {
      codes.push(String(current.code));
    }
    current = "cause" in current ? current.cause : undefined;
  }
  return codes;
}

function logBlogSanityError(scope: string, error: unknown): void {
  if (isHttpError(error)) {
    console.error(`[blog] ${scope} Sanity request failed`, {
      statusCode: error.statusCode,
      message: error.message,
    });
    return;
  }

  if (error instanceof Error) {
    const code = "code" in error && error.code != null ? String(error.code) : undefined;
    console.error(`[blog] ${scope} Sanity request failed`, {
      name: error.name,
      message: error.message,
      ...(code ? { code } : {}),
    });
    return;
  }

  console.error(`[blog] ${scope} Sanity request failed`);
}
