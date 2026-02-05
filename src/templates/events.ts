import type { EventStage } from "../utils/global";

export type EventTemplate = {
  scenario: string;
  description: string;
  endpoint: string;
  method: "POST" | "GET";
  generate: () => unknown;
};

export const EVENT_TEMPLATES: EventTemplate[] = [
  {
    scenario: "missing_linen",
    description: "Linen missing beyond threshold",
    endpoint: "/rpc/events",
    method: "POST",
    generate: () => ({
      scenario: "missing_linen",
      now: new Date().toISOString(),
      client_id: "client-a",
      events: [
        {
          linen_id: "LIN-001",
          department_id: "DEP-01",
          missing_since_days: 92,
        },
      ],
    }),
  },

  {
    scenario: "collection_created",
    description: "Collection order created",
    endpoint: "/collection_order",
    method: "POST",
    generate: () => ({
      timestamp: Math.floor(Date.now() / 1000),
      code: `COL-${crypto.randomUUID().slice(0, 8)}`,
      customer_id: "CUS-01",
      department_id: "DEP-01",
      collection_class: "regular",
      return_kind: "clean",
      servicing: true,
      lines: [
        {
          linen_type_id: "LT-01",
          count: 40,
        },
      ],
    }),
  },
];

export type ApiEventMap = {
  apiId: string;
  domain: EventStage;
  scenarios: string[];
};

export const API_EVENT_MAP: ApiEventMap[] = [
  {
    apiId: "events",
    domain: "linen",
    scenarios: ["missing_linen", "damaged_linen", "linen_discarded"],
  },
  {
    apiId: "events",
    domain: "collection",
    scenarios: ["collection_created", "collection_updated"],
  },
  {
    apiId: "events",
    domain: "packing",
    scenarios: ["packing_list_created"],
  },
  {
    apiId: "events",
    domain: "delivery",
    scenarios: ["delivery_order_created"],
  },
  {
    apiId: "sync-data",
    domain: "sync",
    scenarios: ["client_sync"],
  },
];
