export type ApiDefinition = {
  id: string;
  label: string;
  endpoint: string;
  method: "POST" | "GET";
  kind: "rpc" | "event" | "query";
  description?: string;
};

export const API_REGISTRY: ApiDefinition[] = [
  {
    id: "events",
    label: "Events (RPC)",
    endpoint: "/rpc/events",
    method: "POST",
    kind: "rpc",
    description: "Primary event ingestion pipeline",
  },
  {
    id: "sync-data",
    label: "Client Sync",
    endpoint: "/rpc/sync-data",
    method: "POST",
    kind: "rpc",
  },

  // read-only, no templates
  {
    id: "customer",
    label: "Customer View",
    endpoint: "/customer",
    method: "GET",
    kind: "query",
  },
];
