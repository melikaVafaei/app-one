// This app's client — 401 guard lives in @mz/core (base); only the URL comes from env.
// Empty env → falls back to the RELATIVE /api/v1: the browser talks to this app's own
// origin, and the app proxies /api to the infra gateway (withMz in dev, ingress in prod).
import { createServiceClient } from "@mz/core";

const serviceUrl =
  (typeof window === "undefined"
    ? process.env.SERVICE_URL
    : process.env.NEXT_PUBLIC_SERVICE_URL) ?? "/api/v1";

export const api = createServiceClient({
  serviceUrl,
  basePath: "",
});

export default api;
