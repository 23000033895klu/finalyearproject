import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Bell,
  Eye,
  XCircle,
  Settings,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, EmptyState, SectionTitle } from '@/components/ui';
import { alerts } from '@/data';
import type { AlertItem, AlertSeverity } from '@/types';

const severityConfig: Record<AlertSeverity, { icon: LucideIcon; border: string; bg: string; text: string; label: string }> = {
  red: { icon: AlertOctagon, border: 'border-l-danger-500', bg: 'bg-danger-50', text: 'text-danger-700', label: 'CRITICAL' },
  yellow: { icon: AlertTriangle, border: 'border-l-warning-500', bg: 'bg-warning-50', text: 'text-warning-700', label: 'WARNING' },
  green: { icon: CheckCircle2, border: 'border-l-success-500', bg: 'bg-success-50', text: 'text-success-700', label: 'RESOLVED' },
};

function AlertCard({ alert }: { alert: AlertItem }) {
  const { toast } = useNav();
  const cfg = severityConfig[alert.severity];
  const Icon = cfg.icon;

  return (
    <Card className={`p-5 border-l-4 ${cfg.border} hover:shadow-card-hover transition-shadow`}>
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center shrink-0`}>
          <Icon className={`w-5 h-5 ${cfg.text}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-ink-900">{alert.title}</h3>
            <Badge
              variant={alert.severity === 'red' ? 'failed' : alert.severity === 'yellow' ? 'warning' : 'success'}
              size="sm"
              label={cfg.label}
            />
          </div>
          <p className="text-xs text-ink-500 mb-1">{alert.source}</p>
          <p className="text-sm text-ink-600">{alert.message}</p>
          <p className="text-xs text-ink-400 mt-2">{alert.time}</p>
        </div>
      </div>
      <div className="flex gap-2 mt-4 pt-3 border-t border-ink-100">
        <Button variant="secondary" size="sm" icon={<Eye className="w-3.5 h-3.5" />} onClick={() => toast('info', `Viewing alert: ${alert.title}`)}>View Alert</Button>
        {alert.severity !== 'green' && (
          <Button variant="ghost" size="sm" icon={<XCircle className="w-3.5 h-3.5" />} onClick={() => toast('success', 'Alert dismissed.')}>Dismiss</Button>
        )}
        <Button variant="ghost" size="sm" icon={<Settings className="w-3.5 h-3.5" />} onClick={() => toast('info', 'Opening alert configuration…')}>Configure</Button>
      </div>
    </Card>
  );
}

export function AlertsScreen() {
  const { navigate } = useNav();
  const hasAlerts = alerts.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Alerts</h1>
          <p className="text-sm text-ink-500 mt-1">{alerts.length} alerts · {alerts.filter(a => a.severity !== 'green').length} active</p>
        </div>
        <Button variant="secondary" icon={<Settings className="w-4 h-4" />} onClick={() => navigate({ name: 'settings' })}>Alert Rules</Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Critical', count: alerts.filter(a => a.severity === 'red').length, color: 'text-danger-600', bg: 'bg-danger-50' },
          { label: 'Warning', count: alerts.filter(a => a.severity === 'yellow').length, color: 'text-warning-600', bg: 'bg-warning-50' },
          { label: 'Resolved', count: alerts.filter(a => a.severity === 'green').length, color: 'text-success-600', bg: 'bg-success-50' },
        ].map((s) => (
          <Card key={s.label} className={`p-5 ${s.bg}`}>
            <p className="text-xs font-semibold text-ink-500 uppercase tracking-wide">{s.label}</p>
            <p className={`text-3xl font-extrabold ${s.color} mt-1`}>{s.count}</p>
          </Card>
        ))}
      </div>

      {hasAlerts ? (
        <div className="space-y-4">
          {alerts.map((a) => (
            <AlertCard key={a.id} alert={a} />
          ))}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={<Bell className="w-8 h-8" />}
            title="You're all clear"
            description="No active alerts. All systems are operating within normal parameters."
          />
        </Card>
      )}
    </div>
  );
}
