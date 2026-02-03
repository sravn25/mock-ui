import { useState } from "react";

const Output = ({ curl }: { curl: string }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(curl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <div className="flex justify-between pb-2">
        <label className="block text-sm mb-1 text-slate-400">
          Generated curl
        </label>
        <button
          onClick={onCopy}
          className="text-xs px-2 py-1 rounded border border-slate-700
                     bg-slate-900 hover:bg-slate-800
                     text-slate-300 hover:text-white
                     transition"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-slate-900 border border-slate-700 rounded p-3 text-sm overflow-auto">
        {curl}
      </pre>
    </div>
  );
};

export default Output;
