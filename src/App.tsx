import { useEffect, useMemo, useState } from "react";
import { buildCurl, isValidJson } from "./utils/helper";
import { API_BASE_URL, DEFAULT_PAYLOAD } from "./utils/global";
import Output from "./components/output";
import Warning from "./components/warning";
import Editor from "./components/editor";
import Selector from "./components/selector";
import {
  SCENARIO_REGISTRY,
  type ScenarioKey,
} from "./templates/scenarios/scenarioRegistry";
import {
  generateBulkPayload,
  generateScenarioPayload,
} from "./utils/generator";
import { API_REGISTRY, type ApiDefinition } from "./utils/registry";

export default function App() {
  const [scenario, setScenario] = useState<ScenarioKey>("missing_linen");
  const [payload, setPayload] = useState(DEFAULT_PAYLOAD);
  const [endpoint, setEndpoint] = useState<ApiDefinition>(API_REGISTRY[0]);
  const [bulkCount, setBulkCount] = useState(1);

  const validJson = isValidJson(payload);

  const headers: Record<string, string> = {
    ...(endpoint.method === "POST" && {
      "Content-Type": "application/json",
    }),
    "X-Test-Mode": "true",
  };

  const curl = buildCurl(
    endpoint.method,
    `${API_BASE_URL}${endpoint.endpoint}`,
    headers,
    endpoint.method === "POST" ? payload : undefined,
  );

  useEffect(() => {
    const entry = SCENARIO_REGISTRY[scenario];
    const matchedEndpoint = API_REGISTRY.find((e) => e.id === entry.apiId);
    if (matchedEndpoint) setEndpoint(matchedEndpoint);
  }, [scenario]);

  const nextPayload = useMemo(() => {
    return bulkCount === 1
      ? generateScenarioPayload(scenario)
      : generateBulkPayload(scenario, bulkCount);
  }, [scenario, bulkCount]);

  return (
    <div className="h-screen flex justify-center bg-slate-950 text-slate-100 p-4">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-xl font-semibold">
          Driver App - Mock Scenario Builder
        </h1>

        {/* Endpoint selector */}
        <Selector endpoint={endpoint} onChange={setEndpoint} />

        <select
          value={scenario}
          onChange={(e) => setScenario(e.target.value as ScenarioKey)}
          className="bg-slate-900 border border-slate-700 rounded p-2 text-sm"
        >
          {Object.entries(SCENARIO_REGISTRY).map(([key, entry]) => (
            <option key={key} value={key}>
              {key.replaceAll("_", " ")}
            </option>
          ))}
        </select>

        {/* Payload editor */}
        {endpoint.method === "POST" && (
          <Editor value={payload} onChange={setPayload} isValid={validJson} />
        )}

        {/* curl output */}
        <Output curl={curl} method={endpoint.method} />

        {/* invalid json warning */}
        {!validJson && endpoint.method === "POST" && <Warning />}

        <div className="text-xs text-slate-500">Dev-only tool • No auth</div>
      </div>
    </div>
  );
}
