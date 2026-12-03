import { useState, useEffect } from 'react';
import {
  Activity,
  Cpu,
  MemoryStick,
  Timer,
  AlertTriangle,
  Zap,
  Boxes,
  RefreshCw,
  ExternalLink,
  Bell,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, StatusDot, SectionTitle } from '@/components/ui';

/* ---------- Chart Data ---------- */

function generatePoints(base: number, variance: number, count = 24): number[] {
  return Array.from({ length: count }, (_, i) => base + Math.sin(i * 0.5) * variance + (Math.random() - 0.5) * variance * 0.5);
}

function LineChart({ data, color, height = 120 }: { data: number[]; color: string; height?: number }) {
  const max = Math.max(...data) * 1.1;
  const min = Math.min(...data) * 0.9;
  const range = max - min || 1;
  const width = 100;
  const step = width / (data.length - 1);

  const points = data.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * height;
    return [x, y];
  });

  const pathD = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const areaD = `${pathD} L${width},${height} L0,${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#grad-${color})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([x, y], i) => i === points.length - 1 && (
        <circle key={i} cx={x} cy={y} r="2" fill={color} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  color,
  trend,
  data,
}: {
  label: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  color: string;
  trend: string;
  data: number[];
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
            <Icon className="w-4.5 h-4.5" style={{ color }} />
          </div>
          <span className="text-xs font-semibold text-ink-500">{label}</span>
        </div>
        <span className="text-xs text-ink-400">{trend}</span>
      </div>
      <p className="text-2xl font-extrabold text-ink-900">{value}<span className="text-sm text-ink-400 ml-1">{unit}</span></p>
      <div className="mt-3 -mx-1">
        <LineChart data={data} color={color} height={60} />
      </div>
    </Card>
  );
}

export function MonitoringScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'CPU Usage', value: '42', unit: '%', icon: Cpu, color: '#2563EB', trend: '+3%', data: generatePoints(42, 8) },
    { label: 'Memory Usage', value: '58', unit: '%', icon: MemoryStick, color: '#059669', trend: '+1%', data: generatePoints(58, 6) },
    { label: 'Request Latency', value: '124', unit: 'ms', icon: Timer, color: '#2563EB', trend: '−12ms', data: generatePoints(124, 20) },
    { label: 'Error Rate', value: '0.8', unit: '%', icon: AlertTriangle, color: '#D97706', trend: '+0.1%', data: generatePoints(8, 3) },
    { label: 'Requests/min', value: '2,450', unit: '', icon: Zap, color: '#2563EB', trend: '+340', data: generatePoints(2450, 300) },
    { label: 'Active Pods', value: '6/6', unit: '', icon: Boxes, color: '#059669', trend: 'Stable', data: generatePoints(6, 0.5) },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-ink-900">Monitoring & Observability</h1>
            <Badge variant="healthy" />
          </div>
          <p className="text-sm text-ink-500 mt-1">Environment: Production · Real-time metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<RefreshCw className="w-4 h-4" />} onClick={() => { setTick(tick + 1); toast('info', 'Metrics refreshed.'); }}>Refresh Metrics</Button>
          <Button variant="secondary" icon={<ExternalLink className="w-4 h-4" />} onClick={() => toast('info', 'Opening Grafana dashboard…')}>View Grafana</Button>
          <Button icon={<Bell className="w-4 h-4" />} onClick={() => navigate({ name: 'alerts' })}>Configure Alert</Button>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((m) => (
          <MetricCard key={m.label + tick} {...m} />
        ))}
      </div>

      {/* Large charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <SectionTitle title="CPU Usage" subtitle="Last 24 data points · 1m interval" action={<Badge variant="success" size="sm" label="NORMAL" />} />
          <div className="mt-4">
            <LineChart data={generatePoints(42, 10, 30)} color="#2563EB" height={180} />
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-ink-500">
            <span>24 min ago</span>
            <span>12 min ago</span>
            <span>Now</span>
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Memory Usage" subtitle="Last 24 data points · 1m interval" action={<Badge variant="success" size="sm" label="NORMAL" />} />
          <div className="mt-4">
            <LineChart data={generatePoints(58, 8, 30)} color="#059669" height={180} />
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-ink-500">
            <span>24 min ago</span>
            <span>12 min ago</span>
            <span>Now</span>
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Request Latency" subtitle="P95 latency in milliseconds" action={<Badge variant="warning" size="sm" label="ELEVATED" />} />
          <div className="mt-4">
            <LineChart data={generatePoints(124, 25, 30)} color="#2563EB" height={180} />
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-ink-500">
            <span>24 min ago</span>
            <span>12 min ago</span>
            <span>Now</span>
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Error Rate" subtitle="Percentage of failed requests" action={<Badge variant="success" size="sm" label="LOW" />} />
          <div className="mt-4">
            <LineChart data={generatePoints(8, 3, 30)} color="#D97706" height={180} />
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-ink-500">
            <span>24 min ago</span>
            <span>12 min ago</span>
            <span>Now</span>
          </div>
        </Card>
      </div>

      {/* Health summary */}
      <Card className="p-5">
        <SectionTitle title="System Health Summary" subtitle="Overall production environment status" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: 'API Gateway', status: 'healthy' as const },
            { label: 'Database', status: 'healthy' as const },
            { label: 'Cache (Redis)', status: 'healthy' as const },
            { label: 'Pod-03', status: 'degraded' as const },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2 p-3 bg-ink-50 rounded-lg">
              <StatusDot status={s.status} />
              <span className="text-sm font-medium text-ink-700">{s.label}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
