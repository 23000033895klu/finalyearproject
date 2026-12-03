import { type ReactNode, type ButtonHTMLAttributes, useEffect, useRef } from 'react';
import { Loader2, X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

/* ---------- Button ---------- */

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-sm border border-transparent',
  secondary:
    'bg-white text-ink-700 hover:bg-ink-50 active:bg-ink-100 border border-ink-200 shadow-sm',
  danger:
    'bg-danger-600 text-white hover:bg-danger-700 active:bg-danger-800 shadow-sm border border-transparent',
  success:
    'bg-success-600 text-white hover:bg-success-700 active:bg-success-800 shadow-sm border border-transparent',
  ghost: 'bg-transparent text-ink-600 hover:bg-ink-100 active:bg-ink-200 border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-lg',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}

/* ---------- Badge ---------- */

type BadgeVariant =
  | 'success'
  | 'running'
  | 'failed'
  | 'warning'
  | 'queued'
  | 'cancelled'
  | 'healthy'
  | 'degraded'
  | 'neutral';

const badgeConfig: Record<BadgeVariant, { dot: string; text: string; bg: string; label: string }> = {
  success: { dot: 'bg-success-500', text: 'text-success-700', bg: 'bg-success-50', label: 'SUCCESS' },
  running: { dot: 'bg-brand-500 animate-pulse', text: 'text-brand-700', bg: 'bg-brand-50', label: 'RUNNING' },
  failed: { dot: 'bg-danger-500', text: 'text-danger-700', bg: 'bg-danger-50', label: 'FAILED' },
  warning: { dot: 'bg-warning-500', text: 'text-warning-600', bg: 'bg-warning-50', label: 'WARNING' },
  queued: { dot: 'bg-ink-400', text: 'text-ink-600', bg: 'bg-ink-100', label: 'QUEUED' },
  cancelled: { dot: 'bg-ink-400', text: 'text-ink-500', bg: 'bg-ink-100', label: 'CANCELLED' },
  healthy: { dot: 'bg-success-500', text: 'text-success-700', bg: 'bg-success-50', label: 'HEALTHY' },
  degraded: { dot: 'bg-warning-500', text: 'text-warning-600', bg: 'bg-warning-50', label: 'DEGRADED' },
  neutral: { dot: 'bg-ink-400', text: 'text-ink-600', bg: 'bg-ink-100', label: 'NEUTRAL' },
};

export function Badge({ variant, label, size = 'md' }: { variant: BadgeVariant; label?: string; size?: 'sm' | 'md' }) {
  const cfg = badgeConfig[variant];
  const sizeCls = size === 'sm' ? 'text-[10px] px-1.5 py-0.5 gap-1' : 'text-xs px-2 py-1 gap-1.5';
  return (
    <span className={`inline-flex items-center font-semibold rounded-full ${cfg.bg} ${cfg.text} ${sizeCls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {label ?? cfg.label}
    </span>
  );
}

export function StatusDot({ status }: { status: 'healthy' | 'degraded' | 'down' | 'success' | 'running' | 'failed' | 'warning' }) {
  const colorMap: Record<string, string> = {
    healthy: 'bg-success-500',
    success: 'bg-success-500',
    running: 'bg-brand-500 animate-pulse',
    degraded: 'bg-warning-500',
    warning: 'bg-warning-500',
    down: 'bg-danger-500',
    failed: 'bg-danger-500',
  };
  return <span className={`inline-block w-2 h-2 rounded-full ${colorMap[status]}`} />;
}

/* ---------- Card ---------- */

export function Card({
  children,
  className = '',
  hover = false,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-ink-200 shadow-card ${hover ? 'transition-all duration-200 hover:shadow-card-hover hover:border-ink-300 cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  icon,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between p-5 pb-0">
      <div className="flex items-start gap-3">
        {icon && <div className="text-ink-500 mt-0.5">{icon}</div>}
        <div>
          <h3 className="text-sm font-bold text-ink-900">{title}</h3>
          {subtitle && <p className="text-xs text-ink-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

/* ---------- Modal ---------- */

export function Modal({
  open,
  onClose,
  children,
  title,
  subtitle,
  size = 'md',
  icon,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const sizeCls = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }[size];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div
        ref={ref}
        className={`relative w-full ${sizeCls} bg-white rounded-2xl shadow-2xl border border-ink-200 animate-scale-in max-h-[90vh] overflow-y-auto scrollbar-thin`}
      >
        {(title || icon) && (
          <div className="flex items-start justify-between p-6 pb-4">
            <div className="flex items-start gap-3">
              {icon}
              <div>
                {title && <h2 className="text-lg font-bold text-ink-900">{title}</h2>}
                {subtitle && <p className="text-sm text-ink-500 mt-1">{subtitle}</p>}
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-ink-400 hover:text-ink-700 hover:bg-ink-100 rounded-lg p-1.5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="px-6 pb-6">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Toast ---------- */

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastData {
  id: string;
  type: ToastType;
  message: string;
}

const toastIcons: Record<ToastType, ReactNode> = {
  success: <CheckCircle2 className="w-5 h-5 text-success-600" />,
  error: <AlertCircle className="w-5 h-5 text-danger-600" />,
  info: <Info className="w-5 h-5 text-brand-600" />,
  warning: <AlertTriangle className="w-5 h-5 text-warning-600" />,
};

const toastBorder: Record<ToastType, string> = {
  success: 'border-l-success-500',
  error: 'border-l-danger-500',
  info: 'border-l-brand-500',
  warning: 'border-l-warning-500',
};

export function Toast({ toast, onClose }: { toast: ToastData; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`flex items-center gap-3 bg-white rounded-xl shadow-card-hover border border-ink-200 border-l-4 ${toastBorder[toast.type]} px-4 py-3 animate-slide-in-right min-w-[320px] max-w-md`}>
      {toastIcons[toast.type]}
      <p className="text-sm font-medium text-ink-800 flex-1">{toast.message}</p>
      <button onClick={onClose} className="text-ink-400 hover:text-ink-700 transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

/* ---------- Input ---------- */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  icon?: ReactNode;
}

export function Input({ label, hint, icon, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-semibold text-ink-700 mb-1.5">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">{icon}</div>}
        <input
          className={`w-full h-10 ${icon ? 'pl-10' : 'pl-3'} pr-3 text-sm bg-white border border-ink-200 rounded-lg text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all ${className}`}
          {...props}
        />
      </div>
      {hint && <p className="text-xs text-ink-500 mt-1">{hint}</p>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
}

export function Select({ label, hint, className = '', children, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-semibold text-ink-700 mb-1.5">{label}</label>}
      <select
        className={`w-full h-10 px-3 text-sm bg-white border border-ink-200 rounded-lg text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </select>
      {hint && <p className="text-xs text-ink-500 mt-1">{hint}</p>}
    </div>
  );
}

/* ---------- Progress Bar ---------- */

export function Progress({ value, color = 'brand', animated = false, className = '' }: { value: number; color?: 'brand' | 'success' | 'danger' | 'warning'; animated?: boolean; className?: string }) {
  const colorMap = {
    brand: 'bg-brand-500',
    success: 'bg-success-500',
    danger: 'bg-danger-500',
    warning: 'bg-warning-500',
  };
  return (
    <div className={`w-full h-2 bg-ink-100 rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full ${colorMap[color]} ${animated ? 'transition-all duration-500 ease-out' : ''}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

/* ---------- Spinner ---------- */

export function Spinner({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizeCls = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }[size];
  return <Loader2 className={`${sizeCls} animate-spin text-brand-500 ${className}`} />;
}

/* ---------- Empty State ---------- */

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-ink-100 flex items-center justify-center text-ink-400 mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-ink-800 mb-1">{title}</h3>
      <p className="text-sm text-ink-500 max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}

/* ---------- Tooltip (CSS-based) ---------- */

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="relative group inline-flex">
      {children}
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs font-medium text-white bg-ink-900 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        {label}
      </span>
    </span>
  );
}

/* ---------- Section Title ---------- */

export function SectionTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-base font-bold text-ink-900">{title}</h2>
        {subtitle && <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
