export interface RequestState<T> {
  data: T;
  status: "idle" | "loading" | "ready" | "error";
  error: string | null;
}

export const initialRequest = <T>(data: T): RequestState<T> => ({
  data,
  status: "idle",
  error: null,
});

export const loadingRequest = <T>(data: T): RequestState<T> => ({
  data,
  status: "loading",
  error: null,
});

export const readyRequest = <T>(data: T): RequestState<T> => ({
  data,
  status: "ready",
  error: null,
});

export function failedRequest<T>(data: T, message?: string): RequestState<T> {
  return {
    data,
    status: "error",
    error: message || "Could not load this page. Please try again.",
  };
}
