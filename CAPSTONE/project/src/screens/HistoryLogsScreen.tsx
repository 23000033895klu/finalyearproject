import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Trash2,
  ArrowDownToLine,
  Radio,
  ScrollText,
  RotateCcw,
  Eye,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, SectionTitle, EmptyState } from '@/components/ui';
import { deployments, deploymentLogs } from '@/data';
import type { DeploymentRecord, LogLine } from '@/types';

const statusBadgeVariant: Record<string, 'success' | 'failed' | 'running' | 'warning' | 'queued' | 'cancelled'> = {
  success: 'success',
  failed: 'failed',
  running: 'running',
  warning: 'warning',
  queued: 'queued',
  cancelled: 'cancelled',
};

/* ---------- Deployment History ---------- */

export function DeploymentHistoryScreen() {
  const { navigate, toast } = useNav();
  const [rollbackTarget, setRollbackTarget] = useState<DeploymentRecord | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Deployment History</h1>
          <p className="text-sm text-ink-500 mt-1">{deployments.length} deployments · View, inspect, and rollback past deployments</p>
        </div>
        <Button icon={<ArrowDownToLine className="w-4 h-4" />} variant="secondary" onClick={() => toast('info', 'Exporting deployment history…')}>Export</Button>
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200">
                {['Deployment', 'Version', 'Environment', 'Status', 'Triggered By', 'Duration', 'Time', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deployments.map((d) => (
                <tr key={d.id} className="border-b border-ink-100 hover:bg-ink-50 transition-colors">
                  <td className="py-3 px-3">
                    <button onClick={() => navigate({ name: 'logs', pipelineId: d.number.slice(1) })} className="font-mono font-bold text-brand-600 hover:text-brand-700">
                      {d.number}
                    </button>
                  </td>
                  <td className="py-3 px-3 font-mono text-ink-800">{d.version}</td>
                  <td className="py-3 px-3 text-ink-600">{d.environment}</td>
                  <td className="py-3 px-3">
                    <Badge variant={statusBadgeVariant[d.status]} size="sm" />
                  </td>
                  <td className="py-3 px-3 text-ink-600">{d.triggeredBy}</td>
                  <td className="py-3 px-3 text-ink-600">{d.duration}</td>
                  <td className="py-3 px-3 text-ink-500">{d.time}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => navigate({ name: 'logs', pipelineId: d.number.slice(1) })} className="text-ink-500 hover:text-brand-600 p-1.5 rounded-lg hover:bg-ink-100 transition-colors" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => navigate({ name: 'logs', pipelineId: d.number.slice(1) })} className="text-ink-500 hover:text-brand-600 p-1.5 rounded-lg hover:bg-ink-100 transition-colors" title="View Logs">
                        <ScrollText className="w-4 h-4" />
                      </button>
                      {d.status === 'success' && d.environment === 'Production' && (
                        <button onClick={() => setRollbackTarget(d)} className="text-ink-500 hover:text-danger-600 p-1.5 rounded-lg hover:bg-danger-50 transition-colors" title="Rollback">
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {rollbackTarget && (
        <RollbackModal
          currentVersion="v1.4.3"
          targetVersion={rollbackTarget.version}
          onClose={() => setRollbackTarget(null)}
        />
      )}
    </div>
  );
}

/* ---------- Rollback Modal ---------- */

function RollbackModal({
  currentVersion,
  targetVersion,
  onClose,
}: {
  currentVersion: string;
  targetVersion: string;
  onClose: () => void;
}) {
  const { navigate, toast } = useNav();
  const [phase, setPhase] = useState<'confirm' | 'progress' | 'done'>('confirm');
  const [progress, setProgress] = useState(0);

  const stableVersions = ['v1.4.2', 'v1.4.1', 'v1.4.0'];
  const [selected, setSelected] = useState(targetVersion);

  useEffect(() => {
    if (phase !== 'progress') return;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setPhase('done');
          setTimeout(() => toast('success', `Rollback completed. Production restored to ${selected}.`), 300);
          return 100;
        }
        return p + 5;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [phase, selected, toast]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-ink-200 animate-scale-in max-h-[90vh] overflow-y-auto scrollbar-thin">
        {phase === 'confirm' && (
          <>
            <div className="flex items-start justify-between p-6 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-danger-50 flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-danger-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink-900">Rollback Deployment</h2>
                  <p className="text-sm text-ink-500">Select a previous stable version to restore</p>
                </div>
              </div>
              <button onClick={onClose} className="text-ink-400 hover:text-ink-700 hover:bg-ink-100 rounded-lg p-1.5 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 pb-6 space-y-4">
              <div className="p-4 bg-ink-50 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-500">Current Version</span>
                  <span className="font-mono font-bold text-ink-900">{currentVersion}</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-ink-700 mb-2">Previous Stable Versions</p>
                <div className="space-y-2">
                  {stableVersions.map((v) => (
                    <button
                      key={v}
                      onClick={() => setSelected(v)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                        selected === v ? 'border-brand-500 bg-brand-50' : 'border-ink-200 hover:border-ink-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 ${selected === v ? 'border-brand-600 bg-brand-600' : 'border-ink-300'}`} />
                      <span className="font-mono font-semibold text-ink-800">{v}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-warning-50 border border-warning-200 rounded-lg">
                <span className="text-warning-600 text-lg">!</span>
                <p className="text-sm text-warning-700">Rolling back will replace the current production deployment. This action will cause a brief service interruption.</p>
              </div>
              <div className="flex gap-3 justify-end">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button variant="danger" icon={<RotateCcw className="w-4 h-4" />} onClick={() => { setPhase('progress'); setProgress(0); }}>Confirm Rollback</Button>
              </div>
            </div>
          </>
        )}

        {phase === 'progress' && (
          <div className="p-8 text-center">
            <div className="inline-flex mb-6">
              <div className="w-20 h-20 rounded-full bg-brand-50 flex items-center justify-center">
                <RotateCcw className="w-10 h-10 text-brand-600 animate-spin-slow" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-ink-900">Rolling Back…</h2>
            <p className="text-sm text-ink-500 mt-2">Restoring production to {selected}</p>
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-ink-600">Progress</span>
                <span className="text-sm font-bold text-brand-600">{progress}%</span>
              </div>
              <div className="w-full h-2 bg-ink-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full transition-all duration-100" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        )}

        {phase === 'done' && (
          <div className="p-8 text-center animate-scale-in">
            <div className="relative inline-flex mb-6">
              <div className="w-20 h-20 rounded-full bg-success-50 flex items-center justify-center">
                <RotateCcw className="w-10 h-10 text-success-600" />
              </div>
              <span className="absolute -inset-2 rounded-full border-2 border-success-300 animate-pulse-ring" />
            </div>
            <h2 className="text-xl font-bold text-ink-900">Rollback Completed</h2>
            <p className="text-sm text-ink-500 mt-2">Production restored to <span className="font-mono font-bold text-success-600">{selected}</span></p>
            <div className="flex gap-2 justify-center mt-6">
              <Button onClick={() => navigate({ name: 'monitoring', projectId: 'fitness-tracker' })}>View Monitoring</Button>
              <Button variant="secondary" onClick={onClose}>Close</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Deployment Logs ---------- */

const logLevelColor: Record<LogLine['level'], string> = {
  info: 'text-ink-300',
  success: 'text-success-400',
  warning: 'text-warning-400',
  error: 'text-danger-400',
};

const logLevelPrefix: Record<LogLine['level'], string> = {
  info: 'INFO',
  success: 'OK',
  warning: 'WARN',
  error: 'ERR',
};

export function DeploymentLogsScreen({ pipelineId }: { pipelineId: string }) {
  const { toast } = useNav();
  const [logs, setLogs] = useState<LogLine[]>(deploymentLogs);
  const [autoScroll, setAutoScroll] = useState(true);
  const [live, setLive] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll && logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);

  useEffect(() => {
    if (!live) return;
    const messages: LogLine[] = [
      { time: new Date().toLocaleTimeString('en-US', { hour12: false }), message: 'Health check probe sent to pod fitness-app-03', level: 'info' },
      { time: new Date().toLocaleTimeString('en-US', { hour12: false }), message: 'Response received: 200 OK', level: 'success' },
      { time: new Date().toLocaleTimeString('en-US', { hour12: false }), message: 'Metrics collected: CPU 42%, Memory 58%', level: 'info' },
    ];
    const timer = setInterval(() => {
      setLogs((prev) => [...prev, messages[Math.floor(Math.random() * messages.length)]]);
    }, 2000);
    return () => clearInterval(timer);
  }, [live]);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Deployment Logs</h1>
          <p className="text-sm text-ink-500 mt-1">
            Pipeline: <span className="font-mono text-ink-700">#{pipelineId}</span> · Stage: Kubernetes Deployment
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<Download className="w-4 h-4" />} onClick={() => toast('success', 'Logs downloaded.')}>Download Logs</Button>
          <Button variant="secondary" icon={<Trash2 className="w-4 h-4" />} onClick={() => { setLogs([]); toast('info', 'Logs cleared.'); }}>Clear</Button>
          <Button
            variant={autoScroll ? 'primary' : 'secondary'}
            icon={<ArrowDownToLine className="w-4 h-4" />}
            onClick={() => setAutoScroll(!autoScroll)}
          >
            Auto Scroll
          </Button>
          <Button
            variant={live ? 'success' : 'secondary'}
            icon={<Radio className="w-4 h-4" />}
            onClick={() => setLive(!live)}
          >
            {live ? 'Live: On' : 'Live Logs'}
          </Button>
        </div>
      </div>

      {/* Terminal-style log viewer */}
      <Card className="p-0 overflow-hidden">
        <div className="flex items-center gap-2 px-4 h-10 bg-ink-900 border-b border-ink-700">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-danger-500" />
            <span className="w-3 h-3 rounded-full bg-warning-500" />
            <span className="w-3 h-3 rounded-full bg-success-500" />
          </div>
          <span className="text-xs text-ink-400 font-mono ml-2">deployment-{pipelineId}.log</span>
          {live && <span className="ml-auto flex items-center gap-1.5 text-xs text-success-400 font-mono"><span className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />LIVE</span>}
        </div>
        <div className="bg-ink-950 p-4 h-[500px] overflow-y-auto scrollbar-dark font-mono text-sm">
          {logs.length === 0 ? (
            <p className="text-ink-500 text-center py-8">No logs to display.</p>
          ) : (
            logs.map((log, i) => (
              <div key={i} className="flex items-start gap-3 py-0.5 hover:bg-ink-900/50 rounded px-2 -mx-2">
                <span className="text-ink-500 shrink-0">[{log.time}]</span>
                <span className={`shrink-0 w-10 font-bold ${logLevelColor[log.level]}`}>{logLevelPrefix[log.level]}</span>
                <span className="text-ink-200">{log.message}</span>
              </div>
            ))
          )}
          <div ref={logEndRef} />
        </div>
      </Card>
    </div>
  );
}

/* ---------- Pipelines List ---------- */

const pipelineHistory = [
  { id: '143', project: 'fitness-tracker', branch: 'main', status: 'success' as const, duration: '2m 41s', time: '10:42 AM', commit: '8f32a91' },
  { id: '142', project: 'fitness-tracker', branch: 'main', status: 'success' as const, duration: '2m 34s', time: '10:15 AM', commit: '7a21b3c' },
  { id: '141', project: 'inventory-api', branch: 'develop', status: 'success' as const, duration: '2m 10s', time: '09:48 AM', commit: '5f1c8e2' },
  { id: '140', project: 'fitness-tracker', branch: 'main', status: 'failed' as const, duration: '1m 32s', time: '09:20 AM', commit: '3d9a4f1' },
  { id: '139', project: 'payment-service', branch: 'main', status: 'success' as const, duration: '2m 05s', time: '08:45 AM', commit: '1b7e2d3' },
  { id: '138', project: 'fitness-tracker', branch: 'main', status: 'success' as const, duration: '2m 18s', time: '08:15 AM', commit: '9c4f1a8' },
];

export function PipelinesScreen() {
  const { navigate, toast } = useNav();

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Pipelines</h1>
          <p className="text-sm text-ink-500 mt-1">{pipelineHistory.length} pipeline executions</p>
        </div>
        <Button icon={<Radio className="w-4 h-4" />} onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: '144' }); }}>Run Pipeline</Button>
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200">
                {['Pipeline', 'Project', 'Branch', 'Commit', 'Status', 'Duration', 'Time', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pipelineHistory.map((p) => (
                <tr key={p.id} className="border-b border-ink-100 hover:bg-ink-50 transition-colors">
                  <td className="py-3 px-3">
                    <button onClick={() => navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: p.id })} className="font-mono font-bold text-brand-600 hover:text-brand-700">
                      #{p.id}
                    </button>
                  </td>
                  <td className="py-3 px-3 text-ink-700">{p.project}</td>
                  <td className="py-3 px-3 text-ink-600">{p.branch}</td>
                  <td className="py-3 px-3 font-mono text-xs text-ink-500">{p.commit}</td>
                  <td className="py-3 px-3"><Badge variant={p.status === 'success' ? 'success' : 'failed'} size="sm" /></td>
                  <td className="py-3 px-3 text-ink-600">{p.duration}</td>
                  <td className="py-3 px-3 text-ink-500">{p.time}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: p.id })} className="text-ink-500 hover:text-brand-600 p-1.5 rounded-lg hover:bg-ink-100 transition-colors" title="View Pipeline">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => navigate({ name: 'logs', pipelineId: p.id })} className="text-ink-500 hover:text-brand-600 p-1.5 rounded-lg hover:bg-ink-100 transition-colors" title="View Logs">
                        <ScrollText className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
