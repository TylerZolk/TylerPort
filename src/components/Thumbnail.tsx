import { cardColor, type Picture } from "@/content/pictures";

const WIDTH = 52;
const HEIGHT = 42;

/** The picture the crowd makes, small enough to sit on a button. */
export default function Thumbnail({ picture }: { picture: Picture }) {
  const [width, height] = picture.size!;
  const scale = Math.min((WIDTH - 16) / width, (HEIGHT - 10) / height);
  const x = (WIDTH - width * scale) / 2;
  const y = (HEIGHT - height * scale) / 2;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
      {/* Drawn past the edges, so the button can be any shape. */}
      <rect x={-WIDTH} y={-HEIGHT} width={WIDTH * 3} height={HEIGHT * 3} fill={cardColor(picture.bg)} />
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {picture.shapes!.map(([card, path], i) => (
          <path key={i} d={path} fill={cardColor(card)} />
        ))}
      </g>
      {picture.ground && (
        <rect
          x={-WIDTH}
          y={y + height * scale}
          width={WIDTH * 3}
          height={HEIGHT * 3}
          fill={cardColor(picture.ground)}
        />
      )}
    </svg>
  );
}
