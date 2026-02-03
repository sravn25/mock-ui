import { DEFAULT_PAYLOAD } from "../utils/global";

type EditorProps = {
  value: string;
  onChange: (value: string) => void;
  isValid: boolean;
};

const Editor: React.FC<EditorProps> = ({ value, onChange, isValid }) => {
  const formatJson = () => {
    try {
      const parsed = JSON.parse(value);
      onChange(JSON.stringify(parsed, null, 2));
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm text-slate-400">Request Body</label>

        <div className="flex gap-2">
          {!isValid && (
            <button
              onClick={() => onChange(DEFAULT_PAYLOAD)}
              className="text-xs px-2 py-1 rounded border border-slate-600
              text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={formatJson}
            disabled={!isValid}
            className={`text-xs px-2 py-1 rounded border
            ${
              isValid
                ? "border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer"
                : "border-slate-800 text-slate-600 cursor-not-allowed"
            }`}
          >
            Format
          </button>
        </div>
      </div>

      <textarea
        className={`w-full h-64 bg-slate-900 border rounded p-3 font-mono text-sm
          focus:outline-none focus:ring-1
          ${
            isValid
              ? "border-slate-700 focus:ring-sky-500"
              : "border-red-500 focus:ring-red-500"
          }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
};

export default Editor;
