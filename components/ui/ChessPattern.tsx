import { useId, type SVGAttributes } from "react";

interface ChessPatternProps extends SVGAttributes<SVGSVGElement> {
  squareSize?: number;
}

export function ChessPattern({
  squareSize = 12,
  className = "",
  ...props
}: ChessPatternProps) {
  const patternId = useId();
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      {...props}
    >
      <defs>
        <pattern
          id={patternId}
          width={squareSize * 2}
          height={squareSize * 2}
          patternUnits="userSpaceOnUse"
        >
          <rect x="0" y="0" width={squareSize} height={squareSize} fill="#3ECFB2" />
          <rect
            x={squareSize}
            y={squareSize}
            width={squareSize}
            height={squareSize}
            fill="#3ECFB2"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} opacity="0.15" />
    </svg>
  );
}
