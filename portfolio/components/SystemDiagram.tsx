const mobileNodes = [
  { title: "Core banking", sub: "Oracle transactional and related tables" },
  { title: "Debezium", sub: "log-based CDC" },
  { title: "Kafka", sub: "ordered events" },
  { title: "Neo4j", sub: "accounts and flows" },
  {
    title: "Graph analytics and LLM",
    sub: "suspicious patterns explained",
    accent: true,
  },
];

export default function SystemDiagram() {
  const node = "fill-[#111114] stroke-[#35353d]";
  const label = "fill-[#EDEAE4] text-[13px] font-medium";
  const sub = "fill-[#A3A09A] text-[11px]";
  const description =
    "Changes flow from Finacle on Oracle through Debezium and Kafka into Neo4j, where graph analytics and retrieval feed an LLM explanation layer.";

  return (
    <figure className="w-full max-w-[560px] border border-paper/15 bg-night/70 p-[clamp(1rem,2.5vw,1.5rem)]">
      {/* Stacked flow for narrow screens so labels stay legible. */}
      <div
        role="img"
        aria-label={`AML graph intelligence architecture. ${description}`}
        className="space-y-2 sm:hidden"
      >
        {mobileNodes.map((item, index) => (
          <div key={item.title}>
            <div
              className={`border px-4 py-3 ${
                item.accent
                  ? "border-coral bg-coral"
                  : "border-paper/15 bg-panel"
              }`}
            >
              <div
                className={`copy-sm font-medium ${
                  item.accent ? "text-night" : "text-paper"
                }`}
              >
                {item.title}
              </div>
              <div
                className={`copy-xs mt-0.5 ${
                  item.accent ? "text-night/75" : "text-paper/50"
                }`}
              >
                {item.sub}
              </div>
            </div>
            {index < mobileNodes.length - 1 && (
              <div
                aria-hidden
                className="copy-xs py-1 text-center leading-none text-paper/35"
              >
                ↓
              </div>
            )}
          </div>
        ))}
        <p className="copy-xs border-t border-paper/10 pt-3 text-paper/45">
          Context from core banking records flows alongside the pipeline.
        </p>
      </div>

      <svg
        viewBox="0 0 520 300"
        role="img"
        aria-labelledby="flow-title flow-desc"
        className="hidden h-auto w-full sm:block"
      >
        <title id="flow-title">AML graph intelligence architecture</title>
        <desc id="flow-desc">{description}</desc>

        <g fill="none" stroke="#6b6b75" strokeWidth="1.25">
          <path d="M205 48 H250" />
          <path d="M315 76 V112" />
          <path d="M315 168 V208" />
          <path d="M250 240 H205" />
          <path d="M68 76 V208" strokeDasharray="3 4" />
        </g>
        <g fill="#6b6b75">
          <path d="M249 44 L256 48 L249 52 Z" />
          <path d="M311 111 L315 118 L319 111 Z" />
          <path d="M311 207 L315 214 L319 207 Z" />
          <path d="M206 236 L199 240 L206 244 Z" />
        </g>

        <rect x="20" y="20" width="185" height="56" className={node} />
        <text x="34" y="43" className={label}>Core banking</text>
        <text x="34" y="61" className={sub}>Oracle transactional and related tables</text>

        <rect x="250" y="20" width="130" height="56" className={node} />
        <text x="264" y="43" className={label}>Debezium</text>
        <text x="264" y="61" className={sub}>log-based CDC</text>

        <rect x="250" y="112" width="130" height="56" className={node} />
        <text x="264" y="135" className={label}>Kafka</text>
        <text x="264" y="153" className={sub}>ordered events</text>

        <rect x="250" y="212" width="130" height="56" className={node} />
        <text x="264" y="235" className={label}>Neo4j</text>
        <text x="264" y="253" className={sub}>accounts and flows</text>

        <rect x="20" y="212" width="185" height="56" fill="#FF5A36" stroke="#FF5A36" />
        <text x="34" y="235" className="fill-[#060608] text-[13px] font-semibold">
          Graph analytics and LLM
        </text>
        <text x="34" y="253" className="fill-[#3b1a12] text-[11px]">
          suspicious patterns explained
        </text>

        <text x="30" y="150" className={sub}>context from core</text>
        <text x="30" y="166" className={sub}>banking records</text>
      </svg>
      <figcaption className="copy-xs mt-4 border-t border-paper/10 pt-3 leading-[1.7] text-paper/55">
        Architecture for the AML graph intelligence project: committed changes
        stream from the core banking database into a graph model where
        relationship patterns can be queried and explained.
      </figcaption>
    </figure>
  );
}
