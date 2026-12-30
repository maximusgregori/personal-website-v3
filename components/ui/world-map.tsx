import DottedMap from "dotted-map";

import { WorldMapRoute } from "@/components/ui/world-map-route";

interface WorldMapProps {
  route: { lat: number; lng: number }[];
  label: string;
}

// Rendered at build time, so the map data never ships to the browser.
const map = new DottedMap({ height: 100, grid: "diagonal" });

// The Americas, Europe and Africa: cropped so nearby cities stay apart on a phone.
const VIEW = { x: 20, y: 6, width: 106, height: 92 };

const dots = map
  .getPoints()
  .filter(
    ({ x, y }) =>
      x > VIEW.x &&
      x < VIEW.x + VIEW.width &&
      y > VIEW.y &&
      y < VIEW.y + VIEW.height,
  )
  .map(({ x, y }) => `M${x} ${y.toFixed(1)}h0`)
  .join("");

// The component's own projection does not match its dots; getPin does.
const project = ({ lat, lng }: { lat: number; lng: number }) => {
  const pin = map.getPin({ lat, lng });
  if (!pin) throw new Error(`No map position for ${lat}, ${lng}`);
  return { x: pin.x, y: pin.y };
};

export default function WorldMap({ route, label }: WorldMapProps) {
  const points = route.map(project);
  const path = points
    .map((point, i) => {
      if (i === 0) return `M${point.x} ${point.y}`;
      const from = points[i - 1];
      const lift = Math.hypot(point.x - from.x, point.y - from.y) * 0.25;
      const midX = (from.x + point.x) / 2;
      const midY = (from.y + point.y) / 2 - lift;
      return `Q${midX} ${midY} ${point.x} ${point.y}`;
    })
    .join("");

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
      className="block h-auto w-full"
    >
      <path
        d={dots}
        fill="none"
        strokeWidth={0.6}
        strokeLinecap="round"
        className="stroke-border"
      />
      <WorldMapRoute d={path} />
      {points.map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r={0.8}
          className="fill-primary"
        />
      ))}
    </svg>
  );
}
