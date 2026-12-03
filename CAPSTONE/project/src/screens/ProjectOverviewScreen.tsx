import { useState } from 'react';
import {
  Play,
  GitBranch,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  Container,
  Boxes,
  Activity,
  Clock,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, StatusDot, SectionTitle } from '@/components/ui';
import { getProject } from '@/data';

const tabs = ['Overview', 'Pipelines', 'Deployments', 'Code Quality', 'Containers', 'Kubernetes', 'Monitoring', 'Logs'] as const;
type Tab = (typeof tabs)[number];

const tabIcons: Partial<Record<Tab, LucideIcon>> = {
  Overview: Activity,
  Pipelines: GitBranch,
  Deployments: Rocket,
  'Code Quality': ShieldCheck,
  Containers: Container,
  Kubernetes: Boxes,
  Monitoring: Activity,
  Logs: Clock,
};

export function ProjectOverviewScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();
  const [activeTab, setActiveTab] = useState<Tab>('Overview');
  const project = getProject(projectId);

  if (!project) {
    return <div className="p-8 text-center text-ink-500">Project not found.</div>;
  }

  const overviewCards = [
    { title: 'Latest Build', icon: CheckCircle2, status: 'success' as const, items: [['Pipeline', '#143'], ['Status', 'SUCCESS'], ['Duration', '2m 41s'], ['Commit', '8f32a91']] },
    { title: 'Latest Deployment', icon: Rocket, status: 'success' as const, items: [['Version', project.version], ['Environment', project.environment], ['Status', 'Deployed'], ['Time', project.lastDeployment]] },
    { title: 'Code Quality', icon: ShieldCheck, status: 'success' as const, items: [['Quality Gate', 'PASSED'], ['Bugs', '0'], ['Vulnerabilities', '1'], ['Coverage', '94%']] },
    { title: 'Container', icon: Container, status: 'success' as const, items: [['Image', `${project.name}:${project.version}`], ['Size', '142 MB'], ['Status', 'Stable'], ['Registry', 'ECR']] },
    { title: 'Kubernetes', icon: Boxes, status: 'healthy' as const, items: [['Cluster', 'production-eks'], ['Namespace', 'production'], ['Pods', '6/6'], ['Status', 'Healthy']] },
    { title: 'Monitoring', icon: Activity, status: 'healthy' as const, items: [['CPU', '42%'], ['Memory', '58%'], ['Latency', '124ms'], ['Errors', '0.8%']] },
  ];

  const tabRoutes: Partial<Record<Tab, () => void>> = {
    Pipelines: () => navigate({ name: 'pipeline-execution', projectId, pipelineId: '143' }),
    Deployments: () => navigate({ name: 'deployments' }),
    'Code Quality': () => navigate({ name: 'code-quality', projectId }),
    Containers: () => navigate({ name: 'container-registry', projectId }),
    Kubernetes: () => navigate({ name: 'kubernetes', projectId }),
    Monitoring: () => navigate({ name: 'monitoring', projectId }),
    Logs: () => navigate({ name: 'logs', pipelineId: '143' }),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-ink-900">{project.name}</h1>
            <Badge variant={project.health === 'healthy' ? 'healthy' : 'degraded'} size="sm" />
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-ink-500">
            <span className="flex items-center gap-1.5"><GitBranch className="w-4 h-4" /> {project.repository}</span>
            <span className="flex items-center gap-1.5"><StatusDot status="healthy" /> {project.environment} · {project.health === 'healthy' ? 'Healthy' : 'Degraded'}</span>
          </div>
        </div>
        <Button icon={<Play className="w-4 h-4" />} onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId, pipelineId: '143' }); }}>
          Run Pipeline
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-ink-200 overflow-x-auto scrollbar-thin">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              const route = tabRoutes[tab];
              if (route) route();
            }}
            className={`flex items-center gap-1.5 px-4 h-10 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-ink-500 hover:text-ink-700 hover:border-ink-200'
            }`}
          >
            {(() => {
              const Icon = tabIcons[tab];
              return Icon ? <Icon className="w-4 h-4" /> : null;
            })()}
            {tab}
          </button>
        ))}
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {overviewCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="p-5 hover:shadow-card-hover transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-ink-50 flex items-center justify-center">
                    <Icon className="w-4.5 h-4.5 text-ink-600" />
                  </div>
                  <h3 className="text-sm font-bold text-ink-900">{card.title}</h3>
                </div>
                {card.status === 'success' ? <Badge variant="success" size="sm" /> : <Badge variant="healthy" size="sm" />}
              </div>
              <div className="space-y-1.5">
                {card.items.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between text-xs">
                    <span className="text-ink-500">{k}</span>
                    <span className="font-semibold text-ink-800">{v}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick actions */}
      <Card className="p-5">
        <SectionTitle title="Quick Actions" subtitle="Jump to common tasks for this project" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Edit Pipeline', icon: GitBranch, action: () => navigate({ name: 'pipeline-builder', projectId }) },
            { label: 'View Registry', icon: Container, action: () => navigate({ name: 'container-registry', projectId }) },
            { label: 'Kubernetes', icon: Boxes, action: () => navigate({ name: 'kubernetes', projectId }) },
            { label: 'Monitoring', icon: Activity, action: () => navigate({ name: 'monitoring', projectId }) },
          ].map((a) => (
            <button
              key={a.label}
              onClick={a.action}
              className="flex items-center gap-2 p-3 bg-ink-50 hover:bg-ink-100 rounded-lg text-sm font-medium text-ink-700 transition-colors group"
            >
              <a.icon className="w-4 h-4 text-ink-500 group-hover:text-brand-600" />
              {a.label}
              <ChevronRight className="w-4 h-4 ml-auto text-ink-400 group-hover:text-brand-600" />
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
