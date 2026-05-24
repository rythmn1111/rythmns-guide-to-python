import { useState } from "react";
import type { Topic } from "../curriculum";
import CodeBlock from "./CodeBlock";

type Props = {
  topic: Topic;
  defaultOpen?: boolean;
};

export default function TopicCard({ topic, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`topic ${open ? "topic--open" : ""}`} id={topic.id}>
      <button
        className="topic__header"
        onClick={() => setOpen((v) => !v)}
        type="button"
        aria-expanded={open}
      >
        <span className="topic__chevron">{open ? "▾" : "▸"}</span>
        <span className="topic__title">{topic.title}</span>
      </button>

      {open && (
        <div className="topic__body">
          <p className="topic__definition">{topic.definition}</p>

          {topic.details.length > 0 && (
            <>
              <h4 className="topic__subhead">Key details</h4>
              <ul className="topic__details">
                {topic.details.map((d, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(d) }} />
                ))}
              </ul>
            </>
          )}

          {topic.examples.length > 0 && (
            <>
              <h4 className="topic__subhead">Examples</h4>
              <div className="topic__examples">
                {topic.examples.map((ex, i) => (
                  <CodeBlock
                    key={i}
                    code={ex.code}
                    output={ex.output}
                    title={ex.title}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// turn `inline code` and **bold** into HTML spans for the bullet list
function formatInline(text: string): string {
  // escape first
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}
