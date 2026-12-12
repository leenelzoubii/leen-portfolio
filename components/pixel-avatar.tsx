import { cn } from "@/lib/utils";

// 16 x 16 pixel portrait, hand-drawn with a string grid so it stays crisp at
// any size. Stands in until a real profile photo is available.
const PIXELS = [
  "................",
  "....HHHHHHHH....",
  "..HHHHHHHHHHHH..",
  ".HHHFHHHHHHHHHH.",
  ".HHFFSSSSSSSSHH.",
  ".HHSSSSSSSSSSHH.",
  ".HHSSSSSSSSSSHH.",
  ".HSSEESSSSEESSH.",
  ".HSSSSSSSSSSSSH.",
  ".HSSCCSSSSCCSSH.",
  ".HSSSSMMMMSSSSH.",
  "..HSSSSSSSSSSH..",
  "...SSSSSSSSSS...",
  "..TTTTTTTTTTTT..",
  ".TTTTTTTTTTTTTT.",
  ".TTTTTTTTTTTTTT.",
];

const COLORS: Record<string, string> = {
  H: "#2a2420", // hair
  S: "#e9b98f", // skin
  E: "#2a2420", // eyes
  C: "#f2a6b8", // cheeks
  M: "#a83f66", // mouth
  T: "#2f5f3a", // top
  F: "#f28ab2", // flower
};

export function PixelAvatar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("block", className)}
      role="img"
      aria-label="Pixel-art portrait placeholder for Leen El Zoubi"
      shapeRendering="crispEdges"
    >
      <rect width="64" height="64" fill="#e5ecd5" />
      {PIXELS.flatMap((row, y) =>
        row.split("").map((cell, x) => {
          const fill = COLORS[cell];
          if (!fill) return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x * 4}
              y={y * 4}
              width="4"
              height="4"
              fill={fill}
            />
          );
        }),
      )}
    </svg>
  );
}
