import axios from "axios";

const api = axios.create({
  withCredentials: true,
  responseType: "json",
  transitional: { silentJSONParsing: false },
});

export const sessionExpired = "oceanstay:session-expired";
const connectionError = "Could not connect to OceanStay. Please try again.";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function errorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return connectionError;
}

export function normalizeApiError(
  error: unknown,
  authenticated = false,
): Error {
  if (error instanceof ApiError || axios.isCancel(error)) return error;

  if (axios.isAxiosError<{ message?: string }>(error) && error.response) {
    const { status, data } = error.response;
    if (authenticated && status === 401 && !error.config?.signal?.aborted) {
      window.dispatchEvent(new Event(sessionExpired));
    }

    const message = data?.message;
    return new ApiError(
      typeof message === "string" && message
        ? message
        : `OceanStay could not complete this request (${status}).`,
      status,
    );
  }

  return new ApiError(connectionError, 0);
}

export function sessionRejected(error: unknown) {
  return error instanceof ApiError && [401, 403].includes(error.status);
}

export default api;
