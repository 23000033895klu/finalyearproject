import { useEffect, useState } from 'react';
import {
  GitCommit,
  Hammer,
  FlaskConical,
  ShieldCheck,
  Container,
  UploadCloud,
  Boxes,
  Rocket,
  Activity,
  CheckCircle2,
  Clock,
  ScrollText,
  Pause,
  XCircle,
  Play,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, Progress } from '@/components/ui';
import { pipelineStages } from '@/data';
import type { PipelineStage, StageStatus } from '@/types';

const stageIcons: Record<string, LucideIcon> = {
  source: GitCommit,
  build: Hammer,
  'unit-test': FlaskConical,
  sonarqube: ShieldCheck,
  'docker-build': Container,
  'push-image': UploadCloud,
  'k8s-staging': Boxes,
  production: Rocket,
  monitoring: Activity,
};

const stageStatusConfig: Record<StageStatus, { color: string; bg: string; border: string; label: string }> = {
  success: { color: 'text-success-600', bg: 'bg-success-50', border: 'border-success-500', label: 'SUCCESS' },
  running: { color: 'text-brand-600', bg: 'bg-brand-50', border: 'border-brand-500', label: 'RUNNING' },
  queued: { color: 'text-ink-400', bg: 'bg-ink-50', border: 'border-ink-200', label: 'QUEUED' },
  failed: { color: 'text-danger-600', bg: 'bg-danger-50', border: 'border-danger-500', label: 'FAILED' },
  cancelled: { color: 'text-ink-500', bg: 'bg-ink-100', border: 'border-ink-300', label: 'CANCELLED' },
  skipped: { color: 'text-ink-400', bg: 'bg-ink-50', border: 'border-ink-200', label: 'SKIPPED' },
};

export function PipelineExecutionScreen({ projectId, pipelineId }: { projectId: string; pipelineId: string }) {
  const { navigate, toast } = useNav();
  const [stages, setStages] = useState<PipelineStage[]>(pipelineStages);
  const [paused, setPaused] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => {
    if (paused || cancelled) return;
    const timer = setInterval(() => {
      setStages((prev) => {
        const runningIdx = prev.findIndex((s) => s.status === 'running');
        const queuedIdx = prev.findIndex((s) => s.status === 'queued');
        if (runningIdx === -1 && queuedIdx === -1) {
          clearInterval(timer);
          setTimeout(() => {
            toast('success', 'Pipeline completed successfully.');
            navigate({ name: 'pipeline-success', pipelineId });
          }, 800);
          return prev;
        }
        const next = [...prev];
        if (runningIdx !== -1) {
          next[runningIdx] = { ...next[runningIdx], status: 'success', duration: '24s', timestamp: '10:43:45' };
          if (queuedIdx !== -1) {
            next[queuedIdx] = { ...next[queuedIdx], status: 'running', timestamp: '10:43:46' };
          }
        }
        return next;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [paused, cancelled, navigate, toast, pipelineId]);

  const completedCount = stages.filter((s) => s.status === 'success').length;
  const progress = Math.round((completedCount / stages.length) * 100);
  const allDone = completedCount === stages.length;

  const handleCancel = () => {
    setCancelled(true);
    setStages((prev) => prev.map((s) => (s.status === 'running' || s.status === 'queued' ? { ...s, status: 'cancelled' as StageStatus } : s)));
    toast('warning', 'Pipeline cancelled.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-ink-900">Pipeline #{pipelineId}</h1>
            {cancelled ? (
              <Badge variant="cancelled" />
            ) : allDone ? (
              <Badge variant="success" />
            ) : (
              <Badge variant="running" />
            )}
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-ink-500">
            <span>Repository: <span className="font-medium text-ink-700">fitness-tracker</span></span>
            <span>Branch: <span className="font-medium text-ink-700">main</span></span>
            <span>Commit: <span className="font-mono text-ink-700">8f32a91</span></span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<ScrollText className="w-4 h-4" />} onClick={() => navigate({ name: 'logs', pipelineId })}>View Logs</Button>
          {!cancelled && !allDone && (
            <>
              <Button variant="secondary" icon={paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />} onClick={() => { setPaused(!paused); toast('info', paused ? 'Pipeline resumed.' : 'Pipeline paused.'); }}>
                {paused ? 'Resume' : 'Pause'}
              </Button>
              <Button variant="danger" icon={<XCircle className="w-4 h-4" />} onClick={handleCancel}>Cancel Pipeline</Button>
            </>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-ink-700">Overall Progress</span>
          <span className="text-sm font-bold text-ink-900">{progress}%</span>
        </div>
        <Progress value={progress} animated color={cancelled ? 'danger' : 'brand'} />
        <p className="text-xs text-ink-500 mt-2">
          {completedCount} of {stages.length} stages completed · {cancelled ? 'Pipeline was cancelled' : allDone ? 'Pipeline completed successfully' : 'Pipeline is running…'}
        </p>
      </Card>

      {/* Pipeline tracker */}
      <Card className="p-6">
        <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-thin">
          {stages.map((stage, i) => {
            const Icon = stageIcons[stage.id] ?? Activity;
            const cfg = stageStatusConfig[stage.status];
            return (
              <div key={stage.id} className="flex items-center shrink-0">
                <div className="flex flex-col items-center gap-2 w-28">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${cfg.bg} ${cfg.border}`}
                  >
                    {stage.status === 'success' ? (
                      <CheckCircle2 className="w-7 h-7 text-success-600" />
                    ) : stage.status === 'running' ? (
                      <div className="relative">
                        <Icon className="w-6 h-6 text-brand-600" />
                        <span className="absolute -inset-2 rounded-full border-2 border-brand-400 animate-pulse-ring" />
                      </div>
                    ) : stage.status === 'cancelled' ? (
                      <XCircle className="w-7 h-7 text-ink-400" />
                    ) : (
                      <Icon className="w-6 h-6 text-ink-400" />
                    )}
                  </div>
                  <span className={`text-xs font-semibold ${cfg.color}`}>{stage.name}</span>
                  {stage.status === 'success' && stage.duration && (
                    <span className="text-[10px] text-ink-500 flex items-center gap-0.5"><Clock className="w-3 h-3" />{stage.duration}</span>
                  )}
                  {stage.status === 'running' && (
                    <span className="text-[10px] text-brand-600 font-medium">Running…</span>
                  )}
                  {stage.status === 'queued' && (
                    <span className="text-[10px] text-ink-400">Queued</span>
                  )}
                </div>
                {i < stages.length - 1 && (
                  <div className={`w-8 h-0.5 mx-0.5 rounded-full transition-colors duration-500 ${stage.status === 'success' ? 'bg-success-400' : 'bg-ink-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Stage details table */}
      <Card className="p-5">
        <h2 className="text-sm font-bold text-ink-900 mb-3">Stage Details</h2>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200">
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Stage</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Status</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Duration</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Timestamp</th>
                <th className="text-right text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Logs</th>
              </tr>
            </thead>
            <tbody>
              {stages.map((stage) => {
                const Icon = stageIcons[stage.id] ?? Activity;
                const cfg = stageStatusConfig[stage.status];
                return (
                  <tr key={stage.id} className="border-b border-ink-100 hover:bg-ink-50 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-ink-500" />
                        <span className="font-medium text-ink-800">{stage.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={stage.status === 'success' ? 'success' : stage.status === 'running' ? 'running' : stage.status === 'cancelled' ? 'cancelled' : 'queued'} size="sm" label={cfg.label} />
                    </td>
                    <td className="py-3 px-3 text-ink-600">{stage.duration ?? '—'}</td>
                    <td className="py-3 px-3 text-ink-500 font-mono text-xs">{stage.timestamp ?? '—'}</td>
                    <td className="py-3 px-3 text-right">
                      <button onClick={() => navigate({ name: 'logs', pipelineId })} className="text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 text-xs font-medium">
                        <ScrollText className="w-3.5 h-3.5" /> View
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function PipelineSuccessScreen({ pipelineId }: { pipelineId: string }) {
  const { navigate, toast } = useNav();
  const stages = [
    { name: 'Build', icon: Hammer },
    { name: 'Unit Tests', icon: FlaskConical },
    { name: 'SonarQube', icon: ShieldCheck },
    { name: 'Docker', icon: Container },
    { name: 'Kubernetes', icon: Boxes },
    { name: 'Production', icon: Rocket },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8 text-center animate-scale-in">
        <div className="relative inline-flex mb-6">
          <div className="w-20 h-20 rounded-full bg-success-50 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-success-600" />
          </div>
          <span className="absolute -inset-2 rounded-full border-2 border-success-300 animate-pulse-ring" />
        </div>

        <h1 className="text-2xl font-extrabold text-ink-900">Deployment Pipeline Completed</h1>
        <p className="text-sm text-ink-500 mt-2">All stages passed. Your code is now live in production.</p>

        <div className="grid grid-cols-2 gap-3 mt-6 text-left">
          {[
            ['Pipeline', `#${pipelineId}`],
            ['Version', 'v1.4.3'],
            ['Environment', 'Production'],
            ['Duration', '2m 41s'],
          ].map(([k, v]) => (
            <div key={k} className="p-3 bg-ink-50 rounded-lg">
              <p className="text-xs text-ink-500">{k}</p>
              <p className="text-sm font-bold text-ink-900 mt-0.5">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-success-50 rounded-lg">
          <p className="text-xs font-semibold text-success-700 uppercase tracking-wide mb-3">Stages Completed</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {stages.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-sm text-ink-700">
                <CheckCircle2 className="w-4 h-4 text-success-600 shrink-0" />
                <s.icon className="w-4 h-4 text-ink-500" />
                {s.name}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mt-6">
          <Button icon={<Rocket className="w-4 h-4" />} onClick={() => navigate({ name: 'deployment-center' })}>View Deployment</Button>
          <Button variant="secondary" icon={<Activity className="w-4 h-4" />} onClick={() => navigate({ name: 'monitoring', projectId: 'fitness-tracker' })}>View Monitoring</Button>
          <Button variant="secondary" icon={<ScrollText className="w-4 h-4" />} onClick={() => navigate({ name: 'logs', pipelineId })}>View Logs</Button>
          <Button variant="secondary" icon={<Play className="w-4 h-4" />} onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: '144' }); }}>Run Again</Button>
        </div>
      </Card>
    </div>
  );
}
