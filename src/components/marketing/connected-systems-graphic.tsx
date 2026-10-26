const NODES = [
  { x: 60, y: 60, r: 5 },
  { x: 180, y: 30, r: 4 },
  { x: 260, y: 110, r: 6 },
  { x: 150, y: 150, r: 4 },
  { x: 40, y: 190, r: 4 },
  { x: 320, y: 50, r: 4 },
  { x: 230, y: 220, r: 5 },
  { x: 100, y: 240, r: 4 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 0],
  [3, 4],
  [2, 5],
  [2, 6],
  [3, 6],
  [6, 7],
  [4, 7],
];

/**
 * Original, lightweight "connected intelligence" visual for the hero:
 * a graph of nodes and edges rather than a literal brain or robot. Pure
 * SVG + CSS so it stays fast and respects prefers-reduced-motion globally.
 */
export function ConnectedSystemsGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 280"
      className={className}
      role="img"
      aria-label="Diagram of interconnected nodes representing a network of coordinated intelligent systems"
    >
      <g stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5">
        {EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
          />
        ))}
      </g>
      {NODES.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={node.r}
          className="fill-accent"
          style={{
            animation: `rayneops-pulse 3.6s ease-in-out ${i * 0.3}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes rayneops-pulse {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
      `}</style>
    </svg>
  );
}
