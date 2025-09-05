import "server-only";

import { cache } from "react";
import { headers } from "next/headers";

import { initAuth } from "@acme/auth";

import { env } from "~/env";

const baseUrl =
  env.VERCEL_ENV === "production"
    ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
    : env.VERCEL_ENV === "preview"
      ? `https://${env.VERCEL_URL}`
      : "http://localhost:3000";

const productionUrl = env.VERCEL_PROJECT_PRODUCTION_URL ?? "turbo.t3.gg";
const isLocalhost = productionUrl.includes("localhost");

export const auth = initAuth({
  baseUrl,
  productionUrl: isLocalhost
    ? `http://${productionUrl}`
    : `https://${productionUrl}`,
  secret: env.AUTH_SECRET,
  googleClientId: env.AUTH_GOOGLE_CLIENT_ID,
  googleClientSecret: env.AUTH_GOOGLE_CLIENT_SECRET,
});

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);
