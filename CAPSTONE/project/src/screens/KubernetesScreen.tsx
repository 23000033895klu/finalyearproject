import { useState } from 'react';
import {
  Boxes,
  Server,
  Rocket,
  Scale,
  RotateCcw,
  ScrollText,
  Activity,
  Cpu,
  MemoryStick,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, StatusDot, Progress, SectionTitle, Modal } from '@/components/ui';
import { pods } from '@/data';
import type { Pod } from '@/types';

const clusterStats = [
  { label: 'Nodes', value: '3', icon: Server },
  { label: 'Pods', value: '6/6', icon: Boxes },
  { label: 'Deployments', value: '4', icon: Rocket },
  { label: 'Services', value: '5', icon: Activity },
];

const podStatusColor: Record<Pod['status'], string> = {
  Running: 'text-success-600',
  Pending: 'text-warning-600',
  Failed: 'text-danger-600',
  CrashLoopBackOff: 'text-danger-600',
};

export function KubernetesScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();
  const [scaleModal, setScaleModal] = useState(false);
  const [restartModal, setRestartModal] = useState(false);
  const [replicas, setReplicas] = useState(6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Kubernetes Cluster</h1>
          <div className="flex items-center gap-4 mt-1 text-sm text-ink-500">
            <span>Cluster: <span className="font-medium text-ink-700">Production-EKS</span></span>
            <span>Namespace: <span className="font-medium text-ink-700">production</span></span>
            <span className="flex items-center gap-1.5"><StatusDot status="healthy" /> Healthy</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<Scale className="w-4 h-4" />} onClick={() => setScaleModal(true)}>Scale</Button>
          <Button variant="secondary" icon={<RotateCcw className="w-4 h-4" />} onClick={() => setRestartModal(true)}>Restart Pods</Button>
          <Button variant="danger" icon={<RotateCcw className="w-4 h-4" />} onClick={() => navigate({ name: 'deployments' })}>Rollback</Button>
          <Button icon={<Rocket className="w-4 h-4" />} onClick={() => navigate({ name: 'deployment-center' })}>Deploy</Button>
        </div>
      </div>

      {/* Cluster stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {clusterStats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <p className="text-xs text-ink-500">{s.label}</p>
                  <p className="text-xl font-extrabold text-ink-900">{s.value}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Pod table */}
      <Card className="p-5">
        <SectionTitle
          title="Pods"
          subtitle="6 pods running in production namespace"
          action={<Button variant="ghost" size="sm" icon={<ScrollText className="w-3.5 h-3.5" />} onClick={() => navigate({ name: 'logs', pipelineId: '143' })}>View Logs</Button>}
        />
        <div className="overflow-x-auto scrollbar-thin mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200">
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Pod</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Status</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">CPU</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Memory</th>
                <th className="text-left text-xs font-semibold text-ink-500 uppercase tracking-wide py-2 px-3">Age</th>
              </tr>
            </thead>
            <tbody>
              {pods.map((pod) => (
                <tr key={pod.id} className="border-b border-ink-100 hover:bg-ink-50 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-mono font-medium text-ink-800">{pod.name}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <StatusDot status={pod.status === 'Running' ? 'healthy' : 'failed'} />
                      <span className={`font-medium ${podStatusColor[pod.status]}`}>{pod.status}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16"><Progress value={pod.cpu} color={pod.cpu > 80 ? 'danger' : 'brand'} /></div>
                      <span className="text-xs text-ink-600">{pod.cpu}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16"><Progress value={pod.memory} color={pod.memory > 80 ? 'danger' : 'success'} /></div>
                      <span className="text-xs text-ink-600">{pod.memory}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-ink-500">{pod.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Resource usage summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-5 h-5 text-brand-600" />
            <h3 className="text-sm font-bold text-ink-900">Avg CPU Usage</h3>
          </div>
          <p className="text-3xl font-extrabold text-ink-900">39.8%</p>
          <Progress value={39.8} color="brand" animated className="mt-3" />
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <MemoryStick className="w-5 h-5 text-success-600" />
            <h3 className="text-sm font-bold text-ink-900">Avg Memory Usage</h3>
          </div>
          <p className="text-3xl font-extrabold text-ink-900">50.0%</p>
          <Progress value={50} color="success" animated className="mt-3" />
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-ink-600" />
            <h3 className="text-sm font-bold text-ink-900">Cluster Uptime</h3>
          </div>
          <p className="text-3xl font-extrabold text-ink-900">42d 6h</p>
          <p className="text-xs text-ink-500 mt-1">Last restart: 2 hours ago</p>
        </Card>
      </div>

      {/* Scale Modal */}
      <Modal open={scaleModal} onClose={() => setScaleModal(false)} title="Scale Deployment" subtitle="Adjust the number of pod replicas" icon={<div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center"><Scale className="w-5 h-5 text-brand-600" /></div>}>
        <div className="space-y-4">
          <div className="p-4 bg-ink-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-ink-600">Current Replicas</span>
              <span className="text-sm font-bold text-ink-900">6</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-600">New Replicas</span>
              <span className="text-sm font-bold text-brand-600">{replicas}</span>
            </div>
          </div>
          <div>
            <input type="range" min="1" max="12" value={replicas} onChange={(e) => setReplicas(Number(e.target.value))} className="w-full accent-brand-600" />
            <div className="flex justify-between text-xs text-ink-400 mt-1">
              <span>1</span><span>6</span><span>12</span>
            </div>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setScaleModal(false)}>Cancel</Button>
            <Button onClick={() => { setScaleModal(false); toast('success', `Deployment scaled to ${replicas} replicas.`); }}>Confirm Scale</Button>
          </div>
        </div>
      </Modal>

      {/* Restart Modal */}
      <Modal open={restartModal} onClose={() => setRestartModal(false)} title="Restart All Pods" subtitle="This will restart all 6 pods in the production namespace" icon={<div className="w-10 h-10 rounded-xl bg-warning-50 flex items-center justify-center"><RotateCcw className="w-5 h-5 text-warning-600" /></div>}>
        <div className="space-y-4">
          <div className="p-4 bg-warning-50 border border-warning-200 rounded-lg">
            <p className="text-sm text-warning-700">Warning: Restarting pods will cause a brief interruption in service. This action cannot be undone.</p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setRestartModal(false)}>Cancel</Button>
            <Button variant="danger" icon={<RotateCcw className="w-4 h-4" />} onClick={() => { setRestartModal(false); toast('info', 'Restarting all pods…'); }}>Confirm Restart</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
