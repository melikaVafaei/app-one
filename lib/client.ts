// This app's client — 401 guard lives in @mz/core (base); only the URL comes from env.
import { createServiceClient } from "@mz/core";

const serviceUrl =
  (typeof window === "undefined"
    ? process.env.SERVICE_URL
    : process.env.NEXT_PUBLIC_SERVICE_URL) ?? "";

export const api = createServiceClient({
  serviceUrl,
  basePath: "",
});

export default api;
