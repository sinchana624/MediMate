import React from 'react';
import { DoseStatus, InteractionSeverity } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  dot = false,
}) => {
  const variantStyles = {
    primary: 'bg-teal-950/70 text-teal-300 border-teal-800/80 shadow-2xs',
    secondary: 'bg-slate-800/80 text-slate-300 border-slate-700/80',
    success: 'bg-emerald-950/70 text-emerald-300 border-emerald-800/80',
    warning: 'bg-amber-950/70 text-amber-300 border-amber-800/80',
    danger: 'bg-rose-950/70 text-rose-300 border-rose-800/80',
    info: 'bg-sky-950/70 text-sky-300 border-sky-800/80',
    purple: 'bg-purple-950/70 text-purple-300 border-purple-800/80',
    outline: 'bg-transparent text-slate-300 border-slate-700',
  };

  const dotColors = {
    primary: 'bg-teal-400',
    secondary: 'bg-slate-400',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-rose-400',
    info: 'bg-sky-400',
    purple: 'bg-purple-400',
    outline: 'bg-slate-400',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-medium',
    lg: 'text-sm px-3 py-1.5 font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${variantStyles[variant]} ${sizeStyles[size]} transition-colors ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} shadow-xs`} />}
      {children}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: DoseStatus }> = ({ status }) => {
  switch (status) {
    case 'taken':
      return (
        <Badge variant="success" dot>
          <span className="font-semibold">Taken</span>
        </Badge>
      );
    case 'upcoming':
      return (
        <Badge variant="primary" dot>
          <span className="font-semibold">Upcoming</span>
        </Badge>
      );
    case 'missed':
      return (
        <Badge variant="warning" dot>
          <span className="font-semibold">Missed</span>
        </Badge>
      );
    default:
      return null;
  }
};

export const SeverityBadge: React.FC<{ severity: InteractionSeverity }> = ({ severity }) => {
  switch (severity) {
    case 'high':
      return (
        <Badge variant="danger" size="md" dot>
          <span className="font-bold tracking-wide">High Risk</span>
        </Badge>
      );
    case 'moderate':
      return (
        <Badge variant="warning" size="md" dot>
          <span className="font-semibold">Moderate</span>
        </Badge>
      );
    case 'mild':
      return (
        <Badge variant="info" size="md" dot>
          <span>Minor</span>
        </Badge>
      );
    case 'none':
      return (
        <Badge variant="success" size="md" dot>
          <span>Compatible</span>
        </Badge>
      );
    default:
      return null;
  }
};
