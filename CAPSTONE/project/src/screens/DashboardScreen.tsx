import { useEffect, useState } from 'react';
import {
  FolderGit2,
  CheckCircle2,
  XCircle,
  Rocket,
  Plus,
  Activity,
  Cpu,
  MemoryStick,
  Timer,
  AlertTriangle,
  ChevronRight,
  Play,
  ScrollText,
  RotateCcw,
  GitCommit,
  Hammer,
  FlaskConical,
  ShieldCheck,
  Container,
  UploadCloud,
  Boxes,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, StatusDot, SectionTitle } from '@/components/ui';
import { projects, pipelineStages } from '@/data';
import type { PipelineStage } from '@/types';

const summaryCards = [
  { label: 'Total Projects', value: '12', icon: FolderGit2, color: 'brand', trend: '+2 this month' },
  { label: 'Successful Builds', value: '108', icon: CheckCircle2, color: 'success', trend: '+14 this week' },
  { label: 'Failed Builds', value: '7', icon: XCircle, color: 'danger', trend: '−3 this week' },
  { label: 'Active Deployments', value: '4', icon: Rocket, color: 'brand', trend: 'In progress' },
];

const healthCards = [
  { label: 'Production', status: 'healthy' as const, detail: 'All systems operational' },
  { label: 'Kubernetes', status: 'healthy' as const, detail: '18/18 Pods Running' },
];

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

function SummaryCard({ card }: { card: (typeof summaryCards)[number] }) {
  const Icon = card.icon;
  const colorMap: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-600',
    success: 'bg-success-50 text-success-600',
    danger: 'bg-danger-50 text-danger-600',
  };
  return (
    <Card className="p-5 hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-ink-500 uppercase tracking-wide">{card.label}</p>
          <p className="text-3xl font-extrabold text-ink-900 mt-2">{card.value}</p>
          <p className="text-xs text-ink-500 mt-1">{card.trend}</p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colorMap[card.color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </Card>
  );
}

function PipelineOverview() {
  const [stages, setStages] = useState<PipelineStage[]>(pipelineStages);

  useEffect(() => {
    const timer = setInterval(() => {
      setStages((prev) => {
        const runningIdx = prev.findIndex((s) => s.status === 'running');
        const queuedIdx = prev.findIndex((s) => s.status === 'queued');
        if (runningIdx === -1 && queuedIdx === -1) return prev;
        const next = [...prev];
        if (runningIdx !== -1) {
          next[runningIdx] = { ...next[runningIdx], status: 'success', duration: '24s', timestamp: '10:43:45' };
          if (queuedIdx !== -1) {
            next[queuedIdx] = { ...next[queuedIdx], status: 'running', timestamp: '10:43:46' };
          }
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="p-5">
      <SectionTitle
        title="Pipeline Overview"
        subtitle="Live CI/CD pipeline — Pipeline #143"
        action={<Badge variant="running" />}
      />
      <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-thin mt-4">
        {stages.map((stage, i) => {
          const Icon = stageIcons[stage.id] ?? Activity;
          return (
            <div key={stage.id} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-1.5 w-24">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                    stage.status === 'success'
                      ? 'bg-success-50 border-success-500 text-success-600'
                      : stage.status === 'running'
                      ? 'bg-brand-50 border-brand-500 text-brand-600 animate-pulse'
                      : 'bg-ink-50 border-ink-200 text-ink-400'
                  }`}
                >
                  {stage.status === 'success' ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : stage.status === 'running' ? (
                    <div className="relative">
                      <Icon className="w-5 h-5" />
                      <span className="absolute -inset-1 rounded-full border-2 border-brand-400 animate-pulse-ring" />
                    </div>
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span className={`text-[10px] font-semibold text-center leading-tight ${stage.status === 'queued' ? 'text-ink-400' : 'text-ink-700'}`}>
                  {stage.name}
                </span>
              </div>
              {i < stages.length - 1 && (
                <div className={`w-6 h-0.5 mx-0.5 rounded-full ${stage.status === 'success' ? 'bg-success-400' : 'bg-ink-200'}`} />
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function RecentPipeline() {
  const { navigate, toast } = useNav();
  return (
    <Card className="p-5">
      <SectionTitle title="Recent Pipeline" subtitle="Latest execution details" />
      <div className="space-y-3 mt-4">
        <div className="flex items-center justify-between p-3 bg-ink-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
              <GitCommit className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink-900">Pipeline #142</p>
              <p className="text-xs text-ink-500">fitness-app · main · 8f32a91</p>
            </div>
          </div>
          <Badge variant="success" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-ink-50 rounded-lg">
            <p className="text-xs text-ink-500">Repository</p>
            <p className="text-sm font-semibold text-ink-800 mt-0.5">fitness-app</p>
          </div>
          <div className="p-3 bg-ink-50 rounded-lg">
            <p className="text-xs text-ink-500">Duration</p>
            <p className="text-sm font-semibold text-ink-800 mt-0.5">2m 34s</p>
          </div>
        </div>
        <div className="flex gap-2 pt-1">
          <Button variant="secondary" size="sm" icon={<ScrollText className="w-3.5 h-3.5" />} onClick={() => navigate({ name: 'logs', pipelineId: '142' })}>
            View Logs
          </Button>
          <Button variant="secondary" size="sm" icon={<RotateCcw className="w-3.5 h-3.5" />} onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: '143' }); }}>
            Run Again
          </Button>
          <Button size="sm" icon={<ChevronRight className="w-3.5 h-3.5" />} onClick={() => navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: '142' })}>
            View Pipeline
          </Button>
        </div>
      </div>
    </Card>
  );
}

function DeploymentHealth() {
  const { navigate } = useNav();
  const metrics = [
    { label: 'CPU', value: '42%', icon: Cpu, color: 'text-brand-600' },
    { label: 'Memory', value: '58%', icon: MemoryStick, color: 'text-success-600' },
    { label: 'Latency', value: '124ms', icon: Timer, color: 'text-brand-600' },
    { label: 'Error Rate', value: '0.8%', icon: AlertTriangle, color: 'text-warning-600' },
  ];
  return (
    <Card className="p-5">
      <SectionTitle
        title="Deployment Health"
        subtitle="Production environment status"
        action={<Badge variant="healthy" />}
      />
      <div className="grid grid-cols-2 gap-3 mt-4">
        {metrics.map((m) => (
          <div key={m.label} className="p-3 bg-ink-50 rounded-lg">
            <div className="flex items-center gap-2">
              <m.icon className={`w-4 h-4 ${m.color}`} />
              <span className="text-xs text-ink-500">{m.label}</span>
            </div>
            <p className="text-lg font-bold text-ink-900 mt-1">{m.value}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 p-3 bg-success-50 rounded-lg">
        <StatusDot status="healthy" />
        <span className="text-sm font-medium text-success-700">Pods: 6/6 Running</span>
      </div>
      <Button variant="secondary" size="sm" className="w-full mt-3" icon={<Activity className="w-3.5 h-3.5" />} onClick={() => navigate({ name: 'monitoring', projectId: 'fitness-tracker' })}>
        Open Monitoring
      </Button>
    </Card>
  );
}

function ProjectMiniCard({ project }: { project: (typeof projects)[number] }) {
  const { navigate } = useNav();
  return (
    <Card hover className="p-4" onClick={() => navigate({ name: 'project-overview', projectId: project.id })}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-bold text-ink-900">{project.name}</h3>
          <p className="text-xs text-ink-500 mt-0.5">{project.framework} · {project.branch}</p>
        </div>
        <Badge variant={project.health === 'healthy' ? 'healthy' : 'degraded'} size="sm" />
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-ink-500">{project.version}</span>
        <span className="text-ink-500">Deployed {project.lastDeployment}</span>
      </div>
    </Card>
  );
}

export function DashboardScreen() {
  const { navigate, toast } = useNav();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Good morning, DevOps Team</h1>
          <p className="text-sm text-ink-500 mt-1">Monitor your software delivery lifecycle from one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 h-10 px-3 bg-white border border-ink-200 rounded-lg">
            <StatusDot status="healthy" />
            <span className="text-sm font-medium text-ink-700">Environment: Production</span>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId: 'fitness-tracker', pipelineId: '143' }); }}>
            Run Pipeline
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c) => (
          <SummaryCard key={c.label} card={c} />
        ))}
      </div>

      {/* Health cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {healthCards.map((h) => (
          <Card key={h.label} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <StatusDot status={h.status} />
              <div>
                <p className="text-sm font-bold text-ink-900">{h.label}</p>
                <p className="text-xs text-ink-500">{h.detail}</p>
              </div>
            </div>
            <Badge variant="healthy" size="sm" />
          </Card>
        ))}
      </div>

      {/* Pipeline Overview */}
      <PipelineOverview />

      {/* Recent Pipeline + Deployment Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentPipeline />
        <DeploymentHealth />
      </div>

      {/* Active Projects */}
      <div>
        <SectionTitle
          title="Active Projects"
          subtitle="Projects with recent pipeline activity"
          action={<Button variant="ghost" size="sm" icon={<ChevronRight className="w-4 h-4" />} onClick={() => navigate({ name: 'projects' })}>View All</Button>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <ProjectMiniCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
