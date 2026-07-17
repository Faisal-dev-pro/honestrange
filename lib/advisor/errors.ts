// Diagnostic helper for advisor failures. The Anthropic SDK throws typed
// APIError subclasses carrying the status, the API's error `type`/`message`, and
// a request_id — none of which are readable from a bare `console.error(err)` on
// some runtimes. This pulls the useful fields out so logs say what actually
// went wrong. Contains no secrets (SDK errors never carry the API key).

export interface DescribedError {
  name?: string;
  status?: number;
  type?: string;
  message?: string;
  request_id?: string;
  body?: unknown;
}

export function describeError(err: unknown): DescribedError {
  const e = err as {
    name?: string;
    status?: number;
    type?: string;
    message?: string;
    request_id?: string;
    error?: unknown;
  } | null;

  if (!e || typeof e !== "object") return { message: String(err) };

  return {
    name: e.name,
    status: e.status,
    type: e.type,
    message: e.message,
    request_id: e.request_id,
    body: e.error,
  };
}
