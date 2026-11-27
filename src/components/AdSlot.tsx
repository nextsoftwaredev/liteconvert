interface AdSlotProps {
  /**
   * PASTE AD CODE HERE - replace children with your ad network script.
   */
  label: string;
  width: number;
  height: number;
  variant?: 'leaderboard' | 'rectangle';
  className?: string;
  children?: React.ReactNode;
}

/**
 * Ready-to-use ad placeholder slot.
 * Replace the children with ad code from your network (AdSense, etc).
 */
export default function AdSlot({
  label,
  width,
  height,
  variant = 'leaderboard',
  className = '',
  children,
}: AdSlotProps) {
  const isLeader = variant === 'leaderboard';
  return (
    <div
      className={`relative mx-auto flex items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50/70 ${className}`}
      style={{
        maxWidth: isLeader ? '100%' : `${width}px`,
        width: '100%',
        minHeight: `${height}px`,
      }}
      data-ad-slot={label}
    >
      {/* PASTE AD CODE HERE */}
      {children ?? (
        <div className="flex flex-col items-center gap-1 py-6 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Advertisement
          </span>
          <span className="text-xs text-slate-400">
            {label} · {width}×{height}
          </span>
        </div>
      )}
    </div>
  );
}
