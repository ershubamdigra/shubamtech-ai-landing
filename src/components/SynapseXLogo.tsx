interface SynapseXLogoProps {
  className?: string;
  size?: number;
  color?: string;
}

const PATH =
  "M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z";

export default function SynapseXLogo({
  className,
  size = 18,
  color = "currentColor",
}: SynapseXLogoProps) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={color}>
        <path d={PATH} transform="rotate(0)" />
        <path d={PATH} transform="rotate(90)" />
        <path d={PATH} transform="rotate(180)" />
        <path d={PATH} transform="rotate(270)" />
      </g>
    </svg>
  );
}
