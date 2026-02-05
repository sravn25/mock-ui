import { useState } from "react";
import CodeBlock from "./codeBlock";

const Output = ({ curl, method }: { curl: string; method: "GET" | "POST" }) => {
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

  const badgeColor =
    method === "POST"
      ? "bg-emerald-600/20 text-emerald-400 border-emerald-600/30"
      : "bg-sky-600/20 text-sky-400 border-sky-600/30";

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400">Generated curl</span>
          <span className={`text-xs px-2 py-0.5 rounded border ${badgeColor}`}>
            {method}
          </span>
        </div>

        <button
          onClick={onCopy}
          className="text-xs px-2 py-1 rounded border border-slate-700
                     bg-slate-900 hover:bg-slate-800
                     text-slate-300 hover:text-white
                     transition hover:cursor-pointer"
          disabled={copied}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <CodeBlock code={curl} />
    </div>
  );
};

export default Output;
