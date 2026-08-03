const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function bandColor(score) {
  if (score < 40) return '#E11D48'; // crimson
  if (score < 70) return '#FFB020'; // gold
  return '#3EB489'; // green
}

function bandLabel(score) {
  if (score < 40) return 'Needs work';
  if (score < 70) return 'Decent shot';
  return 'Hired energy';
}

export default function ScoreCircle({ score = 0 }) {
  const clamped = Math.max(0, Math.min(100, score));
  const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;
  const color = bandColor(clamped);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-[140px] h-[140px]">
        <svg width="140" height="140" viewBox="0 0 120 120" className="-rotate-90">
          <circle cx="60" cy="60" r={RADIUS} stroke="#232330" strokeWidth="10" fill="none" />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            stroke={color}
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl text-white leading-none">{clamped}</span>
          <span className="text-muted text-xs mt-1">/ 100</span>
        </div>
      </div>
      <span className="text-sm font-medium" style={{ color }}>
        {bandLabel(clamped)}
      </span>
    </div>
  );
}
