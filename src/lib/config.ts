declare const process: { env: { REACT_APP_API_URL?: string } };

export const apiBase = (process.env.REACT_APP_API_URL ?? "")
  .trim()
  .replace(/\/+$/, "");
