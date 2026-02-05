const required = ["VITE_MOCK_URL", "VITE_API_BASE_URL"] as const;

required.forEach((key) => {
  if (!import.meta.env[key]) {
    throw new Error(`Missing env var: ${key}`);
  }
});

export const MOCK_URL = import.meta.env.VITE_MOCK_URL as string;
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

/**
 * REST / RPC endpoints
 */
export const ENDPOINTS = {
  uploads: {
    getFile: (fileId: string) => `/uploads/${fileId}`,
  },

  driver: {
    login: `/rpc/driver/login`,
    changePassword: `/rpc/driver/change-password`,
    trolley: `/rpc/driver/trolley`,
    customers: `/rpc/driver/customers`,
  },

  rpc: { uploadBinary: `/rpc/upload`, events: `/rpc/events` },
} as const;

export const DEFAULT_PAYLOAD = `{
  "scenario": "missing_linen",
  "now": "2026-02-01T10:00:00Z",
  "client_id": "client-a",
  "data": {}
}`;

export type EventStage =
  | "collection"
  | "packing"
  | "delivery"
  | "issue"
  | "linen"
  | "sync";

export const STAGE_RULES: Record<EventStage, string[]> = {
  collection: ["collection_created"],
  packing: ["packing_list_created"],
  delivery: ["delivery_order_created"],
  issue: ["missing_linen", "damaged_linen"],
  linen: ["linen"],
  sync: ["sync-data"],
};
