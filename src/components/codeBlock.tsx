import { useEffect, useRef } from "react";
import Prism from "prismjs";

import "prismjs/components/prism-bash";
import "prismjs/themes/prism-tomorrow.css";

type CodeBlockProps = {
  code: string;
  language?: "bash";
};

const CodeBlock = ({ code, language = "bash" }: CodeBlockProps) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = code;
      Prism.highlightElement(ref.current);
    }
  }, [code]);

  return (
    <pre className="rounded border border-slate-700 bg-slate-900 overflow-auto">
      <code ref={ref} className={`language-${language} text-sm`} />
    </pre>
  );
};

export default CodeBlock;
