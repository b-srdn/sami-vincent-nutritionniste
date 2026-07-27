const ESSENTIELS = [
  { label: "Protéines", color: "#35714b" },
  { label: "Lipides", color: "#c9a96b" },
  { label: "Glucides", color: "#df8a2e" },
  { label: "Vitamines", color: "#7ba574" },
  { label: "Minéraux", color: "#a8c39b" },
  { label: "Fibres", color: "#4e8a63" },
  { label: "Eau", color: "#8fb8c9" },
];

const RADIUS = 205;
const STROKE = 30;
const GAP_DEG = 5;

function makeGeometry(padding: number) {
  const size = 2 * (RADIUS + STROKE / 2 + padding);
  const center = size / 2;
  const polar = (angleDeg: number, radius: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(rad),
      y: center + radius * Math.sin(rad),
    };
  };
  const arcPath = (startDeg: number, endDeg: number, radius: number) => {
    const start = polar(startDeg, radius);
    const end = polar(endDeg, radius);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  };
  return { size, center, polar, arcPath };
}

type PlateRingProps = {
  labels?: boolean;
  animateOnReveal?: boolean;
  className?: string;
};

/**
 * L'assiette d'équilibre — élément signature du site.
 * Sept arcs pour les sept essentiels cités dans le texte de l'approche :
 * protéines, lipides, glucides, vitamines, minéraux, fibres et eau.
 */
export default function PlateRing({
  labels = false,
  animateOnReveal = false,
  className = "",
}: PlateRingProps) {
  const segment = 360 / ESSENTIELS.length;
  const sweep = segment - GAP_DEG;
  const arcLength = (sweep * Math.PI * RADIUS) / 180;
  const { size, center, polar, arcPath } = makeGeometry(labels ? 128 : 18);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={`${animateOnReveal ? "" : "plate-static"} ${className}`}
      role={labels ? "img" : undefined}
      aria-label={
        labels
          ? "L'assiette d'équilibre : protéines, lipides, glucides, vitamines, minéraux, fibres et eau"
          : undefined
      }
      aria-hidden={labels ? undefined : true}
    >
      {/* Rebord de l'assiette */}
      <circle
        cx={center}
        cy={center}
        r={RADIUS - STROKE / 2 - 18}
        fill="none"
        stroke="#dfe3d8"
        strokeWidth="1.5"
      />
      <g className="plate-arcs">
        {ESSENTIELS.map((item, i) => {
          const start = i * segment + GAP_DEG / 2;
          return (
            <path
              key={item.label}
              className="plate-arc"
              d={arcPath(start, start + sweep, RADIUS)}
              fill="none"
              stroke={item.color}
              strokeWidth={STROKE}
              strokeLinecap="round"
              style={
                {
                  "--arc-len": `${arcLength.toFixed(1)}px`,
                  "--arc-delay": `${i * 110}ms`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </g>
      {labels && (
        <g className="hidden sm:block">
          {ESSENTIELS.map((item, i) => {
            const mid = i * segment + segment / 2;
            const pos = polar(mid, RADIUS + STROKE / 2 + 34);
            const cos = Math.cos(((mid - 90) * Math.PI) / 180);
            const anchor =
              cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle";
            return (
              <text
                key={item.label}
                x={pos.x}
                y={pos.y + 7}
                textAnchor={anchor}
                fill="#21362a"
                fontSize="22"
                fontWeight="600"
                fontFamily="var(--font-hanken), sans-serif"
              >
                {item.label}
              </text>
            );
          })}
        </g>
      )}
    </svg>
  );
}

export { ESSENTIELS };
