import { API_REGISTRY, type ApiDefinition } from "../utils/registry";

type SelectorProps = {
  endpoint: ApiDefinition;
  onChange: (endpoint: ApiDefinition) => void;
};

const Selector: React.FC<SelectorProps> = ({ endpoint, onChange }) => {
  return (
    <div>
      <label className="block text-sm mb-1 text-slate-400">Endpoint</label>
      <select
        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm"
        value={endpoint.id}
        onChange={(e) => {
          const selected = API_REGISTRY.find(
            (api) => api.id === e.target.value,
          );
          if (selected) onChange(selected);
        }}
      >
        {API_REGISTRY.map((api) => (
          <option key={api.id} value={api.label}>
            {api.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Selector;
