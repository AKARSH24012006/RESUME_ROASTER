const TONE_STYLES = {
  good: { icon: '✅', border: 'border-emerald-500/30', title: 'text-emerald-400' },
  bad: { icon: '💀', border: 'border-crimson/30', title: 'text-crimson' },
  fix: { icon: '🛠️', border: 'border-gold/30', title: 'text-gold' },
};

export default function FeedbackCard({ title, tone = 'good', items = [] }) {
  const style = TONE_STYLES[tone] || TONE_STYLES.good;

  if (!items.length) return null;

  return (
    <div className={`bg-charraise border ${style.border} rounded-2xl p-6`}>
      <h3 className={`font-display text-xl tracking-wide mb-4 ${style.title}`}>
        <span className="mr-2" aria-hidden="true">
          {style.icon}
        </span>
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="text-gray-300 text-sm leading-6 flex gap-2">
            <span className="text-muted">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
