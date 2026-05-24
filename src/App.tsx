import { useEffect, useMemo, useState } from "react";
import { curriculum, type Section, type Topic } from "./curriculum";
import Sidebar from "./components/Sidebar";
import TopicCard from "./components/TopicCard";

export default function App() {
  const [activeId, setActiveId] = useState<string>(curriculum[0].id);
  const [query, setQuery] = useState("");

  // filter topics by search query (matches across all sections)
  const filtered: Section[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return curriculum;
    return curriculum
      .map((s) => {
        const topics = s.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.definition.toLowerCase().includes(q) ||
            t.id.toLowerCase().includes(q)
        );
        return { ...s, topics };
      })
      .filter((s) => s.topics.length > 0);
  }, [query]);

  // when query results change, snap active section to the first that has results
  useEffect(() => {
    if (query.trim() && filtered.length > 0 && !filtered.some((s) => s.id === activeId)) {
      setActiveId(filtered[0].id);
    }
  }, [filtered, query, activeId]);

  const activeSection: Section | undefined =
    filtered.find((s) => s.id === activeId) ?? filtered[0];

  const totalTopics = curriculum.reduce((n, s) => n + s.topics.length, 0);

  return (
    <div className="app">
      <Sidebar
        sections={curriculum}
        activeId={activeSection?.id ?? curriculum[0].id}
        onSelect={setActiveId}
        query={query}
        onQuery={setQuery}
      />

      <main className="main">
        <header className="hero">
          <h1>
            Learn Python — basics to data science{" "}
            <span className="hero__chip">{totalTopics} topics</span>
          </h1>
          <p>
            click a topic to expand its definition, key details, and runnable
            code examples. work through the sections in order, or jump around.
          </p>
        </header>

        {!activeSection ? (
          <div className="empty">no topics match "{query}"</div>
        ) : (
          <Section section={activeSection} key={activeSection.id} />
        )}
      </main>
    </div>
  );
}

function Section({ section }: { section: Section }) {
  return (
    <section className="section">
      <div className="section__head">
        <span className="section__emoji">{section.emoji}</span>
        <div>
          <h2 className="section__title">{section.title}</h2>
          <p className="section__desc">{section.description}</p>
        </div>
      </div>

      <div className="section__topics">
        {section.topics.map((t: Topic) => (
          <TopicCard key={t.id} topic={t} />
        ))}
      </div>
    </section>
  );
}
