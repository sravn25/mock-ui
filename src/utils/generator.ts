import { EVENT_TEMPLATES } from "../templates/events";
import {
  SCENARIO_REGISTRY,
  type ScenarioKey,
} from "../templates/scenarios/scenarioRegistry";

export function generatePayload(scenario: string): string {
  const template = EVENT_TEMPLATES.find((t) => t.scenario === scenario);
  if (!template) {
    throw new Error(`Unknown scenario: ${scenario}`);
  }
  return JSON.stringify(template.generate(), null, 2);
}

export function generateBulkPayload(scenario: string, count: number): string {
  const template = EVENT_TEMPLATES.find((t) => t.scenario === scenario);
  if (!template) throw new Error("Unknown scenario");

  const payloads = Array.from({ length: count }, () => template.generate());

  return JSON.stringify(payloads, null, 2);
}

export function generateScenarioPayload(scenario: ScenarioKey) {
  if (!(scenario in SCENARIO_REGISTRY)) {
    throw new Error(`Unknown scenario: ${scenario}`);
  }
  const entry = SCENARIO_REGISTRY[scenario as ScenarioKey];
  return JSON.stringify(entry.generator(), null, 2);
}
