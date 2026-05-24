import { useState } from "react";

type Props = {
  code: string;
  output?: string;
  title?: string;
};

export default function CodeBlock({ code, output, title }: Props) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="codeblock">
      {title && <div className="codeblock__title">{title}</div>}
      <div className="codeblock__bar">
        <span className="codeblock__lang">python</span>
        <button className="codeblock__copy" onClick={onCopy} type="button">
          {copied ? "✓ copied" : "copy"}
        </button>
      </div>
      <pre className="codeblock__pre">
        <code>{code}</code>
      </pre>
      {output !== undefined && (
        <div className="codeblock__output">
          <div className="codeblock__output-label">output</div>
          <pre>
            <code>{output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
