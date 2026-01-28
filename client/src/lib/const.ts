export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL === "http://localhost:3001"
    ? "http://localhost:3001/api"
    : `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`;
export const IS_CLOUD = process.env.NEXT_PUBLIC_CLOUD === "true";

// Enable features for self-hosted (can be controlled via env vars)
export const ENABLE_WEB_VITALS = process.env.NEXT_PUBLIC_ENABLE_WEB_VITALS !== "false"; // Enabled by default
export const ENABLE_GSC = process.env.NEXT_PUBLIC_ENABLE_GSC !== "false"; // Enabled by default

// Time constants
export const MINUTES_IN_24_HOURS = 24 * 60; // 1440 minutes

export const DEMO_HOSTNAME = "demo.rybbit.com";

export const FREE_SITE_LIMIT = 1;
export const STANDARD_SITE_LIMIT = 5;
export const STANDARD_TEAM_LIMIT = 3;
