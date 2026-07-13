type WaveDividerProps = {
  className?: string;
  flip?: boolean;
};

export default function WaveDivider({ className = "", flip = false }: WaveDividerProps) {
  return (
    <svg
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-3 w-full max-w-xs ${flip ? "scale-y-[-1]" : ""} ${className}`}
    >
      <path
        d="M0 8c20-10 40 10 60 0s40-10 60 0 40 10 60 0 40-10 60 0 40 10 60 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
