import { collectionCreatedTemplate } from "./collectionCreated";
import { missingLinenTemplate } from "./missingLinen";

export const SCENARIO_REGISTRY = {
  missing_linen: {
    apiId: "events",
    generator: missingLinenTemplate,
  },
  collection_created: {
    apiId: "events",
    generator: collectionCreatedTemplate,
  },
  client_sync: {
    apiId: "sync-data",
    generator: () => ({
      client_id: "client-a",
    }),
  },
} as const;

export type ScenarioKey = keyof typeof SCENARIO_REGISTRY;

export type ScenarioEntry = {
  apiId: string;
  generator: () => unknown;
};
