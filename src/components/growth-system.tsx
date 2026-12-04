const nodes = [
  {
    x: 310,
    y: 64,
    label: "Brand visibility",
    icon: "eye",
  },
  {
    x: 108,
    y: 168,
    label: "Positioning",
    icon: "target",
  },
  {
    x: 512,
    y: 168,
    label: "Performance ads",
    icon: "arrow",
  },
  {
    x: 108,
    y: 392,
    label: "Leads",
    icon: "users",
  },
  {
    x: 512,
    y: 392,
    label: "Brand & content",
    icon: "pencil",
  },
  {
    x: 310,
    y: 492,
    label: "Conversion site",
    icon: "monitor",
  },
] as const;

function NodeIcon({ name }: { name: (typeof nodes)[number]["icon"] }) {
  const stroke = {
    fill: "none",
    stroke: "#f2ece2",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "eye":
      return (
        <g {...stroke}>
          <path d="M16 23c2.4-3.4 4.8-5.1 7.5-5.1s5.1 1.7 7.5 5.1c-2.4 3.4-4.8 5.1-7.5 5.1S18.4 26.4 16 23z" />
          <circle cx="23.5" cy="23" r="2.4" />
        </g>
      );
    case "target":
      return (
        <g {...stroke}>
          <circle cx="23" cy="23" r="7" />
          <circle cx="23" cy="23" r="2.4" />
          <path d="M23 14v-2.5M23 32v2.5M14 23h-2.5M32 23h2.5" />
        </g>
      );
    case "arrow":
      return (
        <g {...stroke}>
          <path d="M18 29l11-11" />
          <path d="M21 18h8v8" />
        </g>
      );
    case "users":
      return (
        <g {...stroke}>
          <circle cx="21.5" cy="21" r="2.8" />
          <path d="M17 29c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4" />
          <circle cx="27.5" cy="22.5" r="2" />
          <path d="M28.5 28.4c.4-1.7 1.5-2.6 2.8-2.6 1.2 0 2.3.7 2.8 2.1" />
        </g>
      );
    case "pencil":
      return (
        <g {...stroke}>
          <path d="M17 30l1-4.2 8.4-8.4a2 2 0 0 1 2.8 0l1.4 1.4a2 2 0 0 1 0 2.8L22.2 30 18 31z" />
          <path d="M25.4 19.6l4 4" />
        </g>
      );
    default:
      return (
        <g {...stroke}>
          <rect x="16.5" y="18.5" width="14" height="10" rx="1.4" />
          <path d="M23.5 28.5v3M20.5 31.5h6" />
        </g>
      );
  }
}

export function GrowthSystem({ className }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden border border-paper/12 bg-[radial-gradient(120%_120%_at_50%_0%,#1f1c1c_0%,#111111_56%,#080808_100%)] text-paper ${className ?? ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-crimson/10 blur-[90px]"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-paper/12 px-5 py-4">
        <p className="text-[0.52rem] tracking-[0.2em] uppercase text-paper/55">
          The system
        </p>
        <p className="text-[0.52rem] tracking-[0.2em] uppercase text-crimson">
          One team
        </p>
      </div>

      <div
        role="img"
        aria-label="A diagram of six connected services - brand visibility, positioning, performance ads, leads, brand and content, and a conversion site - built around your business goals."
        className="relative z-10 px-2 py-3 sm:px-4"
      >
        <svg viewBox="0 0 620 560" className="h-auto w-full" aria-hidden="true">
          <defs>
            <radialGradient id="hub-fill" cx="38%" cy="30%" r="78%">
              <stop offset="0%" stopColor="#e01b3c" />
              <stop offset="58%" stopColor="#c8102e" />
              <stop offset="100%" stopColor="#8f0b20" />
            </radialGradient>
            <filter id="hub-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <linearGradient id="connector" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c8102e" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#c8102e" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Rotation rings */}
          <g className="orbit-breathe">
            <circle
              cx="310"
              cy="280"
              r="238"
              fill="none"
              stroke="rgba(232,220,200,0.18)"
              strokeWidth="1"
              strokeDasharray="2 9"
            />
            <circle cx="310" cy="42" r="3.4" fill="#c8102e" />
            <circle cx="548" cy="280" r="2.4" fill="rgba(232,220,200,0.5)" />
          </g>
          <g className="orbit-breathe-reverse">
            <circle
              cx="310"
              cy="280"
              r="188"
              fill="none"
              stroke="rgba(232,220,200,0.13)"
              strokeWidth="1"
              strokeDasharray="1 7"
            />
            <circle cx="310" cy="92" r="2.6" fill="rgba(232,220,200,0.55)" />
            <circle cx="498" cy="280" r="2" fill="#c8102e" />
          </g>

          {/* Connectors */}
          {nodes.map((node) => (
            <line
              key={`line-${node.label}`}
              x1="310"
              y1="280"
              x2={node.x}
              y2={node.y}
              stroke="url(#connector)"
              strokeWidth="1.4"
              strokeDasharray="5 7"
            />
          ))}

          {/* Hub */}
          <circle
            cx="310"
            cy="280"
            r="86"
            fill="#c8102e"
            opacity="0.35"
            filter="url(#hub-glow)"
            className="hub-pulse"
          />
          <circle cx="310" cy="280" r="88" fill="url(#hub-fill)" />
          <circle
            cx="310"
            cy="280"
            r="98"
            fill="none"
            stroke="rgba(232,220,200,0.16)"
            strokeWidth="1"
          />
          <text
            x="310"
            y="262"
            textAnchor="middle"
            fill="rgba(251,246,236,0.68)"
            fontSize="9"
            fontWeight="700"
            letterSpacing="2.2"
          >
            BUILT AROUND
          </text>
          <text
            x="310"
            y="288"
            textAnchor="middle"
            fill="#fbf6ec"
            fontSize="20"
            fontWeight="700"
          >
            Your business
          </text>
          <text
            x="310"
            y="312"
            textAnchor="middle"
            fill="#fbf6ec"
            fontSize="20"
            fontWeight="700"
          >
            goals
          </text>

          {/* Nodes */}
          {nodes.map((node, i) => (
            <g key={node.label}>
              <rect
                x={node.x - 27}
                y={node.y - 27}
                width="54"
                height="54"
                rx="12"
                fill="#171717"
                stroke="rgba(232,220,200,0.16)"
              />
              <g transform={`translate(${node.x - 23} ${node.y - 23})`}>
                <NodeIcon name={node.icon} />
              </g>
              <circle
                cx={node.x + 21}
                cy={node.y - 21}
                r="2.6"
                fill="#c8102e"
                className="node-pulse"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <text
                x={node.x}
                y={node.y + 46}
                textAnchor="middle"
                fill="#e8dccb"
                fontSize="13"
                fontWeight="700"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-paper/12 px-5 py-4 text-[0.5rem] tracking-[0.16em] uppercase text-paper/55">
        <span>Strategy</span>
        <span aria-hidden="true" className="text-crimson">
          →
        </span>
        <span>Content</span>
        <span aria-hidden="true" className="text-crimson">
          →
        </span>
        <span>Production</span>
        <span aria-hidden="true" className="text-crimson">
          →
        </span>
        <span>Growth</span>
      </div>
    </div>
  );
}
