import { ENDPOINT_OPTIONS, type EndpointOption } from "../utils/endpoints-ui";

type SelectorProps = {
  endpoint: EndpointOption;
  onChange: (value: EndpointOption) => void;
};

const Selector: React.FC<SelectorProps> = ({ endpoint, onChange }) => {
  return (
    <div>
      <label className="block text-sm mb-1 text-slate-400">Endpoint</label>
      <select
        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm"
        value={endpoint.label}
        onChange={(e) =>
          onChange(
            ENDPOINT_OPTIONS.find((opt) => opt.label === e.target.value)!,
          )
        }
      >
        {ENDPOINT_OPTIONS.map((opt) => (
          <option key={opt.label} value={opt.label}>
            {opt.label} ({opt.method})
          </option>
        ))}
      </select>
    </div>
  );
};

export default Selector;
