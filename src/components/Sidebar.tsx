import type { Section } from "../curriculum";

type Props = {
  sections: Section[];
  activeId: string;
  onSelect: (id: string) => void;
  query: string;
  onQuery: (q: string) => void;
};

export default function Sidebar({
  sections,
  activeId,
  onSelect,
  query,
  onQuery,
}: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">🐍</span>
        <div>
          <div className="sidebar__title">py-learning</div>
          <div className="sidebar__subtitle">basics → numpy → pandas → plots</div>
        </div>
      </div>

      <input
        type="search"
        placeholder="search topics..."
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        className="sidebar__search"
      />

      <nav className="sidebar__nav">
        {sections.map((s) => (
          <button
            key={s.id}
            className={`sidebar__item ${activeId === s.id ? "sidebar__item--active" : ""}`}
            onClick={() => onSelect(s.id)}
            type="button"
          >
            <span className="sidebar__emoji">{s.emoji}</span>
            <div className="sidebar__item-text">
              <div className="sidebar__item-title">{s.title}</div>
              <div className="sidebar__item-count">
                {s.topics.length} topics
              </div>
            </div>
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        click a topic to expand it
      </div>
    </aside>
  );
}
