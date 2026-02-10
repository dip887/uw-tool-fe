import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'primary' | 'gray' | 'info' | 'purple';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  primary: 'bg-blue-50 text-blue-700 border-blue-200',
  gray: 'bg-slate-100 text-slate-600 border-slate-200',
  info: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  purple: 'bg-violet-50 text-violet-700 border-violet-200',
};

const dotVariantClasses: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  primary: 'bg-blue-500',
  gray: 'bg-slate-400',
  info: 'bg-cyan-500',
  purple: 'bg-violet-500',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-xs',
  lg: 'px-3 py-1 text-sm',
};

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'gray', size = 'md', dot = false, className = '', children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center font-medium rounded-full border
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${className}
        `}
        {...props}
      >
        {dot && (
          <span
            className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotVariantClasses[variant]}`}
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

// Status-specific badges
interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: 'Processing' | 'Processed';
}

const statusVariants: Record<StatusBadgeProps['status'], BadgeVariant> = {
  Processing: 'warning',
  Processed: 'success',
};

const statusLabels: Record<StatusBadgeProps['status'], string> = {
  Processing: 'Processing',
  Processed: 'Processed',
};

export function StatusBadge({ status, ...props }: StatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} dot {...props}>
      {statusLabels[status]}
    </Badge>
  );
}

// Loan type badge
interface LoanTypeBadgeProps extends Omit<BadgeProps, 'variant'> {
  type: 'BL-Secured' | 'BL-Unsecured';
}

const loanTypeLabels: Record<LoanTypeBadgeProps['type'], string> = {
  'BL-Secured': 'Secured',
  'BL-Unsecured': 'Unsecured',
};

const loanTypeVariants: Record<LoanTypeBadgeProps['type'], BadgeVariant> = {
  'BL-Secured': 'primary',
  'BL-Unsecured': 'purple',
};

export function LoanTypeBadge({ type, ...props }: LoanTypeBadgeProps) {
  return (
    <Badge variant={loanTypeVariants[type]} {...props}>
      {loanTypeLabels[type]}
    </Badge>
  );
}

// Customer segment badge
interface SegmentBadgeProps extends Omit<BadgeProps, 'variant'> {
  segment: 'Salaried' | 'Self-Employed' | 'Business';
}

const segmentVariants: Record<SegmentBadgeProps['segment'], BadgeVariant> = {
  Salaried: 'info',
  'Self-Employed': 'warning',
  Business: 'primary',
};

export function SegmentBadge({ segment, ...props }: SegmentBadgeProps) {
  return (
    <Badge variant={segmentVariants[segment]} {...props}>
      {segment}
    </Badge>
  );
}

// Priority badge
interface PriorityBadgeProps extends Omit<BadgeProps, 'variant'> {
  priority: 'Low' | 'Medium' | 'High';
}

const priorityVariants: Record<PriorityBadgeProps['priority'], BadgeVariant> = {
  Low: 'gray',
  Medium: 'warning',
  High: 'danger',
};

export function PriorityBadge({ priority, ...props }: PriorityBadgeProps) {
  return (
    <Badge variant={priorityVariants[priority]} {...props}>
      {priority}
    </Badge>
  );
}

export default Badge;
