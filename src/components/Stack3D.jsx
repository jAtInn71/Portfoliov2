import React from "react";

const layers = [
  { name: "Frontend", tool: "React" },
  { name: "Backend", tool: "FastAPI" },
  { name: "Database", tool: "PostgreSQL" },
  { name: "Cloud", tool: "Docker" },
];

// Decorative: the same tools are listed as text in the skill cards.
const Stack3D = () => (
  <div className="stack-scene" aria-hidden="true">
    <div className="stack">
      {layers.map((l, i) => (
        <div key={l.name} className="slab" style={{ "--level": layers.length - 1 - i }}>
          <span className="slab-side slab-left" />
          <span className="slab-side slab-front">
            <b>{l.name}</b>
            <span>{l.tool}</span>
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default Stack3D;
