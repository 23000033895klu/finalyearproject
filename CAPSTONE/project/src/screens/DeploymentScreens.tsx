import { useEffect, useState } from 'react';
import {
  Rocket,
  CheckCircle2,
  ArrowLeft,
  AlertTriangle,
  Cpu,
  MemoryStick,
  Clock,
  Server,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, StatusDot, Progress, Modal, SectionTitle } from '@/components/ui';
import type { EnvironmentName } from '@/types';

const environments = [
  {
    name: 'Development' as EnvironmentName,
    status: 'healthy' as const,
    version: 'v1.5.0-dev',
    replicas: '2',
    cpu: '24%',
    memory: '31%',
    lastDeployment: '5 min ago',
    duration: '1m 12s',
  },
  {
    name: 'Staging' as EnvironmentName,
    status: 'healthy' as const,
    version: 'v1.4.3-rc',
    replicas: '3',
    cpu: '38%',
    memory: '45%',
    lastDeployment: '23 min ago',
    duration: '2m 10s',
  },
  {
    name: 'Production' as EnvironmentName,
    status: 'healthy' as const,
    version: 'v1.4.3',
    replicas: '6',
    cpu: '42%',
    memory: '58%',
    lastDeployment: '1 hour ago',
    duration: '2m 41s',
  },
];

const progressStages = [
  { id: 'pull', name: 'Pull Image' },
  { id: 'create', name: 'Create Pods' },
  { id: 'health', name: 'Health Check' },
  { id: 'rolling', name: 'Rolling Update' },
  { id: 'traffic', name: 'Traffic Switch' },
  { id: 'complete', name: 'Completed' },
];

export function DeploymentCenterScreen() {
  const { navigate, toast } = useNav();
  const [confirmModal, setConfirmModal] = useState<EnvironmentName | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Deployment Center</h1>
          <p className="text-sm text-ink-500 mt-1">Manage deployments across all environments</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {environments.map((env) => (
          <Card key={env.name} className="p-5 hover:shadow-card-hover transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-ink-900">{env.name}</h2>
              <Badge variant="healthy" size="sm" />
            </div>

            <div className="space-y-2.5">
              {[
                ['Version', env.version],
                ['Replicas', env.replicas],
                ['CPU', env.cpu],
                ['Memory', env.memory],
                ['Last Deployment', env.lastDeployment],
                ['Duration', env.duration],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between text-sm">
                  <span className="text-ink-500">{k}</span>
                  <span className="font-semibold text-ink-800">{v}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-ink-100">
              <Button size="sm" className="flex-1" icon={<Rocket className="w-3.5 h-3.5" />} onClick={() => setConfirmModal(env.name)}>Deploy</Button>
              <Button variant="secondary" size="sm" className="flex-1" onClick={() => navigate({ name: 'monitoring', projectId: 'fitness-tracker' })}>Details</Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Deploy Confirmation Modal */}
      <Modal
        open={confirmModal !== null}
        onClose={() => setConfirmModal(null)}
        title="Deploy to Production?"
        subtitle="Review the deployment configuration before proceeding."
        icon={<div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center"><Rocket className="w-5 h-5 text-brand-600" /></div>}
      >
        <div className="space-y-4">
          <div className="p-4 bg-ink-50 rounded-lg space-y-2">
            {[
              ['Version', 'v1.4.3'],
              ['Environment', confirmModal ?? 'Production'],
              ['Replicas', '6'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between text-sm">
                <span className="text-ink-500">{k}</span>
                <span className="font-semibold text-ink-800">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex items-start gap-3 p-4 bg-warning-50 border border-warning-200 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-warning-600 shrink-0 mt-0.5" />
            <p className="text-sm text-warning-700">This deployment will replace the currently running version. A rolling update strategy will be used to minimize downtime.</p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setConfirmModal(null)}>Cancel</Button>
            <Button icon={<Rocket className="w-4 h-4" />} onClick={() => { const env = confirmModal ?? 'Production'; setConfirmModal(null); navigate({ name: 'deployment-progress', version: 'v1.4.3', environment: env }); }}>Confirm Deployment</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function DeploymentProgressScreen({ version, environment }: { version: string; environment: EnvironmentName }) {
  const { navigate, toast } = useNav();
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setDone(true);
          setTimeout(() => toast('success', 'Production deployment completed successfully.'), 500);
          return 100;
        }
        return prev + 4;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [toast]);

  useEffect(() => {
    const idx = Math.min(progressStages.length - 1, Math.floor((progress / 100) * progressStages.length));
    setStageIdx(idx);
  }, [progress]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate({ name: 'deployment-center' })} className="text-ink-500 hover:text-ink-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">
            {done ? 'Deployment Successful' : `Deploying ${version}`}
          </h1>
          <p className="text-sm text-ink-500 mt-1">Environment: {environment} · Strategy: Rolling Update</p>
        </div>
      </div>

      {/* Progress card */}
      <Card className="p-8">
        {done ? (
          <div className="text-center animate-scale-in">
            <div className="relative inline-flex mb-6">
              <div className="w-20 h-20 rounded-full bg-success-50 flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-success-600" />
              </div>
              <span className="absolute -inset-2 rounded-full border-2 border-success-300 animate-pulse-ring" />
            </div>
            <h2 className="text-xl font-bold text-ink-900">Deployment Completed</h2>
            <p className="text-sm text-ink-500 mt-2">Version {version} is now live in {environment}.</p>
            <div className="flex gap-2 justify-center mt-6">
              <Button icon={<Rocket className="w-4 h-4" />} onClick={() => navigate({ name: 'monitoring', projectId: 'fitness-tracker' })}>View Deployment</Button>
              <Button variant="secondary" onClick={() => navigate({ name: 'deployments' })}>Deployment History</Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-ink-700">Deployment Progress</span>
              <span className="text-2xl font-extrabold text-brand-600">{progress}%</span>
            </div>
            <Progress value={progress} animated color="brand" />

            <div className="mt-8 space-y-3">
              {progressStages.map((stage, i) => {
                const stageProgress = (progress / 100) * progressStages.length;
                const status = i < stageProgress - 0.5 ? 'success' : i < stageProgress + 0.5 ? 'running' : 'queued';
                return (
                  <div key={stage.id} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      status === 'success' ? 'bg-success-100 text-success-600' :
                      status === 'running' ? 'bg-brand-100 text-brand-600' :
                      'bg-ink-100 text-ink-400'
                    }`}>
                      {status === 'success' ? <CheckCircle2 className="w-5 h-5" /> :
                       status === 'running' ? <div className="w-3 h-3 rounded-full bg-brand-500 animate-pulse" /> :
                       <div className="w-2 h-2 rounded-full bg-ink-300" />}
                    </div>
                    <span className={`text-sm font-medium ${status === 'queued' ? 'text-ink-400' : 'text-ink-800'}`}>{stage.name}</span>
                    {status === 'success' && <span className="text-xs text-success-600 ml-auto">Done</span>}
                    {status === 'running' && <span className="text-xs text-brand-600 ml-auto">In progress…</span>}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
