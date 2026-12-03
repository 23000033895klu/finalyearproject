import { useState } from 'react';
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
  Settings,
  GripVertical,
  Play,
  Save,
  TestTube,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge } from '@/components/ui';
import { pipelineBuilderStages } from '@/data';
import type { PipelineStage } from '@/types';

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

export function PipelineBuilderScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();
  const [stages] = useState<PipelineStage[]>(pipelineBuilderStages);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const handleRun = () => {
    toast('success', 'Pipeline started successfully.');
    navigate({ name: 'pipeline-execution', projectId, pipelineId: '143' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Pipeline Configuration</h1>
          <p className="text-sm text-ink-500 mt-1">Drag stages to reorder. Click a stage to configure its settings.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<Save className="w-4 h-4" />} onClick={() => toast('success', 'Pipeline saved successfully.')}>Save Pipeline</Button>
          <Button variant="secondary" icon={<TestTube className="w-4 h-4" />} onClick={() => toast('info', 'Test run initiated. Checking stage connections…')}>Test Pipeline</Button>
          <Button icon={<Play className="w-4 h-4" />} onClick={handleRun}>Run Pipeline</Button>
        </div>
      </div>

      {/* Pipeline stages */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <GitCommit className="w-5 h-5 text-brand-600" />
          <h2 className="text-sm font-bold text-ink-900">Pipeline Stages</h2>
          <Badge variant="success" size="sm" label="9 STAGES" />
        </div>

        <div className="space-y-2">
          {stages.map((stage, i) => {
            const Icon = stageIcons[stage.id] ?? Activity;
            const isSelected = selectedStage === stage.id;
            return (
              <div key={stage.id}>
                <div
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-brand-500 bg-brand-50/50'
                      : 'border-ink-200 bg-white hover:border-ink-300 hover:shadow-card'
                  }`}
                  onClick={() => setSelectedStage(stage.id)}
                >
                  <div className="flex flex-col items-center gap-1">
                    <GripVertical className="w-4 h-4 text-ink-300" />
                    <span className="text-xs font-bold text-ink-400">{i + 1}</span>
                  </div>

                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-brand-100 text-brand-700' : 'bg-ink-50 text-ink-600'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-ink-900">{stage.name}</h3>
                    <p className="text-xs text-ink-500 mt-0.5">{stage.description}</p>
                  </div>

                  <Badge variant="success" size="sm" label="CONFIGURED" />

                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedStage(stage.id); }}
                    className="text-ink-400 hover:text-ink-700 hover:bg-ink-100 rounded-lg p-2 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                </div>

                {i < stages.length - 1 && (
                  <div className="flex justify-center py-1">
                    <div className="w-0.5 h-5 bg-ink-200 rounded-full" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Stage detail panel */}
      {selectedStage && (
        <Card className="p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            {(() => {
              const stage = stages.find((s) => s.id === selectedStage);
              if (!stage) return null;
              const Icon = stageIcons[stage.id] ?? Activity;
              return (
                <>
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink-900">{stage.name} — Settings</h2>
                    <p className="text-xs text-ink-500">{stage.description}</p>
                  </div>
                </>
              );
            })()}
          </div>

          {(() => {
            const stage = stages.find((s) => s.id === selectedStage);
            if (!stage) return null;
            const settings: Record<string, { label: string; value: string }[]> = {
              source: [{ label: 'Repository', value: 'github.com/deployflow/fitness-tracker' }, { label: 'Branch', value: 'main' }, { label: 'Trigger', value: 'On Push' }],
              build: [{ label: 'Build Command', value: 'npm run build' }, { label: 'Node Version', value: '20.x' }, { label: 'Cache', value: 'Enabled' }],
              'unit-test': [{ label: 'Test Command', value: 'npm test' }, { label: 'Framework', value: 'Jest' }, { label: 'Coverage', value: 'Enabled' }],
              sonarqube: [{ label: 'Project Key', value: 'deployflow:fitness-tracker' }, { label: 'Quality Gate', value: 'Strict' }, { label: 'Timeout', value: '5 min' }],
              'docker-build': [{ label: 'Dockerfile', value: './Dockerfile' }, { label: 'Context', value: '.' }, { label: 'Build Args', value: '2' }],
              'push-image': [{ label: 'Registry', value: 'AWS ECR' }, { label: 'Region', value: 'us-east-1' }, { label: 'Tag Strategy', value: 'Semantic' }],
              'k8s-staging': [{ label: 'Cluster', value: 'staging-eks' }, { label: 'Namespace', value: 'staging' }, { label: 'Replicas', value: '3' }],
              production: [{ label: 'Cluster', value: 'production-eks' }, { label: 'Namespace', value: 'production' }, { label: 'Replicas', value: '6' }],
              monitoring: [{ label: 'Dashboard', value: 'Grafana' }, { label: 'Alerts', value: 'Enabled' }, { label: 'Metrics', value: 'Prometheus' }],
            };
            const stageSettings = settings[stage.id] ?? [];
            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {stageSettings.map((s) => (
                  <div key={s.label} className="p-3 bg-ink-50 rounded-lg">
                    <p className="text-xs text-ink-500">{s.label}</p>
                    <p className="text-sm font-semibold text-ink-800 mt-0.5">{s.value}</p>
                  </div>
                ))}
              </div>
            );
          })()}

          <div className="flex items-center gap-2 mt-4">
            <Button variant="secondary" size="sm" icon={<CheckCircle2 className="w-3.5 h-3.5" />} onClick={() => toast('success', `${stages.find((s) => s.id === selectedStage)?.name} settings saved.`)}>
              Save Settings
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSelectedStage(null)}>Close</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
