import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MatchStatusType } from '../../types/scholarship';

interface StatusBadgeProps {
  status: MatchStatusType;
  score?: number;
  showScore?: boolean;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, score, showScore = true, size = 'sm' }: StatusBadgeProps) {
  const { t } = useApp();

  const config = {
    potential_match: {
      label: t('badgePotentialMatch'),
      icon: CheckCircle2,
      classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      iconClass: 'text-emerald-600',
    },
    needs_verification: {
      label: t('badgeNeedsVerification'),
      icon: AlertCircle,
      classes: 'bg-amber-50 text-amber-800 border-amber-200',
      iconClass: 'text-amber-600',
    },
    not_matched: {
      label: t('badgeNotMatched'),
      icon: XCircle,
      classes: 'bg-rose-50 text-rose-800 border-rose-200',
      iconClass: 'text-rose-600',
    },
  }[status];

  const Icon = config.icon;
  const padding = size === 'md' ? 'px-3 py-1.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold leading-none ${padding} ${config.classes}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${config.iconClass}`} />
      <span>{config.label}</span>
      {showScore && typeof score === 'number' && (
        <span className="ml-0.5 opacity-75">({score}%)</span>
      )}
    </span>
  );
}

