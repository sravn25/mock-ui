import { useState } from "react";
import { buildCurl, isValidJson } from "./utils/helper";
import { API_BASE_URL, DEFAULT_PAYLOAD, ENDPOINTS } from "./utils/global";
import { ENDPOINT_OPTIONS, type EndpointOption } from "./utils/endpoints-ui";
import Output from "./components/output";
import Warning from "./components/warning";
import Editor from "./components/editor";
import Selector from "./components/selector";

export default function App() {
  const [payload, setPayload] = useState(DEFAULT_PAYLOAD);
  const [endpoint, setEndpoint] = useState<EndpointOption>(ENDPOINT_OPTIONS[0]);
  const validJson = isValidJson(payload);

  const headers: Record<string, string> = {
    ...(endpoint.contentType && {
      "Content-Type": endpoint.contentType,
    }),
    "X-Test-Mode": "true",
  };

  const curl = buildCurl(
    "POST",
    `${API_BASE_URL}${ENDPOINTS.rpc.events}`,
    headers,
    endpoint.method === "POST" ? payload : undefined,
  );

  return (
    <div className="h-screen flex justify-center bg-slate-950 text-slate-100 p-4">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-xl font-semibold">
          Driver App - Mock Scenario Builder
        </h1>

        {/* Endpoint selector */}
        <Selector endpoint={endpoint} onChange={setEndpoint} />

        {/* Payload editor */}
        {endpoint.method === "POST" && (
          <Editor value={payload} onChange={setPayload} isValid={validJson} />
        )}

        {/* curl output */}
        <Output curl={curl} />

        {/* invalid json warning */}
        {!validJson && endpoint.method === "POST" && <Warning />}

        <div className="text-xs text-slate-500">Dev-only tool • No auth</div>
      </div>
    </div>
  );
}
