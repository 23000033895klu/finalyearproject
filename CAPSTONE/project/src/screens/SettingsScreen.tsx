import { useState } from 'react';
import {
  Settings,
  GitBranch,
  GitCommit,
  FlaskConical,
  ShieldCheck,
  Container,
  Boxes,
  Cloud,
  Bell,
  Lock,
  Users,
  Save,
  Plug,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Input, Select, SectionTitle, Badge } from '@/components/ui';

const settingsSections: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'repository', label: 'Repository', icon: GitBranch },
  { id: 'cicd', label: 'CI/CD', icon: GitCommit },
  { id: 'testing', label: 'Testing', icon: FlaskConical },
  { id: 'sonarqube', label: 'SonarQube', icon: ShieldCheck },
  { id: 'docker', label: 'Docker', icon: Container },
  { id: 'kubernetes', label: 'Kubernetes', icon: Boxes },
  { id: 'aws', label: 'AWS', icon: Cloud },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'rbac', label: 'RBAC', icon: Users },
];

const sectionContent: Record<string, { label: string; type: 'input' | 'select' | 'toggle'; value: string; options?: string[]; enabled?: boolean }[]> = {
  general: [
    { label: 'Organization Name', type: 'input', value: 'DeployFlow Inc.' },
    { label: 'Default Environment', type: 'select', value: 'Production', options: ['Development', 'Staging', 'Production'] },
    { label: 'Time Zone', type: 'select', value: 'UTC', options: ['UTC', 'EST', 'PST', 'CET'] },
    { label: 'Theme', type: 'select', value: 'Light', options: ['Light', 'Dark', 'System'] },
  ],
  repository: [
    { label: 'Default Branch', type: 'input', value: 'main' },
    { label: 'Git Provider', type: 'select', value: 'GitHub', options: ['GitHub', 'GitLab', 'Bitbucket', 'Azure DevOps'] },
    { label: 'Auto-sync on Push', type: 'toggle', value: '', enabled: true },
    { label: 'Webhook URL', type: 'input', value: 'https://api.deployflow.io/webhook/git' },
  ],
  cicd: [
    { label: 'Max Concurrent Pipelines', type: 'select', value: '5', options: ['1', '3', '5', '10', '20'] },
    { label: 'Default Pipeline Timeout', type: 'input', value: '30 min' },
    { label: 'Retry Failed Stages', type: 'toggle', value: '', enabled: true },
    { label: 'Notify on Failure', type: 'toggle', value: '', enabled: true },
  ],
  testing: [
    { label: 'Test Framework', type: 'select', value: 'Jest', options: ['Jest', 'PyTest', 'JUnit', 'RSpec', 'Go Test'] },
    { label: 'Min Coverage Threshold', type: 'input', value: '80%' },
    { label: 'Fail on Coverage Drop', type: 'toggle', value: '', enabled: true },
    { label: 'Parallel Test Execution', type: 'toggle', value: '', enabled: false },
  ],
  sonarqube: [
    { label: 'SonarQube URL', type: 'input', value: 'https://sonar.deployflow.io' },
    { label: 'Quality Gate', type: 'select', value: 'Strict', options: ['Strict', 'Moderate', 'Lenient'] },
    { label: 'Block Deployment on Failure', type: 'toggle', value: '', enabled: true },
    { label: 'Analysis Timeout', type: 'input', value: '5 min' },
  ],
  docker: [
    { label: 'Registry Provider', type: 'select', value: 'AWS ECR', options: ['AWS ECR', 'Docker Hub', 'GCR', 'Self-hosted'] },
    { label: 'Registry URL', type: 'input', value: '123456789.dkr.ecr.us-east-1.amazonaws.com' },
    { label: 'Auto-tag on Build', type: 'toggle', value: '', enabled: true },
    { label: 'Cleanup Old Images', type: 'toggle', value: '', enabled: true },
  ],
  kubernetes: [
    { label: 'Cluster Provider', type: 'select', value: 'AWS EKS', options: ['AWS EKS', 'GCP GKE', 'Azure AKS', 'Self-managed'] },
    { label: 'Default Namespace', type: 'input', value: 'production' },
    { label: 'Deployment Strategy', type: 'select', value: 'Rolling Update', options: ['Rolling Update', 'Blue/Green', 'Canary'] },
    { label: 'Auto-scale Pods', type: 'toggle', value: '', enabled: false },
  ],
  aws: [
    { label: 'AWS Region', type: 'select', value: 'us-east-1', options: ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1'] },
    { label: 'Access Key ID', type: 'input', value: 'AKIA************' },
    { label: 'S3 Bucket for Artifacts', type: 'input', value: 'deployflow-artifacts' },
    { label: 'IAM Role ARN', type: 'input', value: 'arn:aws:iam::123456789:role/deployflow' },
  ],
  notifications: [
    { label: 'Email Notifications', type: 'toggle', value: '', enabled: true },
    { label: 'Slack Webhook', type: 'input', value: 'https://hooks.slack.com/services/****' },
    { label: 'Notify on Deployment', type: 'toggle', value: '', enabled: true },
    { label: 'Notify on Alert', type: 'toggle', value: '', enabled: true },
  ],
  security: [
    { label: 'Two-Factor Authentication', type: 'toggle', value: '', enabled: true },
    { label: 'Session Timeout', type: 'select', value: '30 min', options: ['15 min', '30 min', '1 hour', '4 hours'] },
    { label: 'IP Allowlist', type: 'input', value: '0.0.0.0/0' },
    { label: 'Audit Logging', type: 'toggle', value: '', enabled: true },
  ],
  rbac: [
    { label: 'Default Role', type: 'select', value: 'Developer', options: ['Admin', 'Developer', 'Viewer', 'Operator'] },
    { label: 'Require Approval for Production', type: 'toggle', value: '', enabled: true },
    { label: 'Max Admin Users', type: 'input', value: '5' },
    { label: 'SSO Provider', type: 'select', value: 'Okta', options: ['Okta', 'Azure AD', 'Google', 'None'] },
  ],
};

export function SettingsScreen() {
  const { toast } = useNav();
  const [active, setActive] = useState('general');
  const [values, setValues] = useState<Record<string, string>>({});
  const [toggles, setToggles] = useState<Record<string, boolean>>({});

  const fields = sectionContent[active] ?? [];

  const getKey = (label: string) => `${active}-${label}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900">Settings</h1>
        <p className="text-sm text-ink-500 mt-1">Configure your DeployFlow platform, integrations, and security policies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6">
        {/* Settings nav */}
        <Card className="p-3 h-fit sticky top-6">
          <nav className="space-y-0.5">
            {settingsSections.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`w-full flex items-center gap-2.5 px-3 h-9 rounded-lg text-sm font-medium transition-all ${
                    active === s.id
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink-600 hover:bg-ink-50 hover:text-ink-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active === s.id ? 'text-brand-600' : 'text-ink-400'}`} />
                  {s.label}
                </button>
              );
            })}
          </nav>
        </Card>

        {/* Settings content */}
        <div className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                {(() => {
                  const section = settingsSections.find((s) => s.id === active);
                  const Icon = section?.icon ?? Settings;
                  return <Icon className="w-5 h-5 text-brand-600" />;
                })()}
                <h2 className="text-base font-bold text-ink-900 capitalize">{settingsSections.find((s) => s.id === active)?.label}</h2>
              </div>
              <Badge variant="success" size="sm" label="CONFIGURED" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => {
                const key = getKey(field.label);
                if (field.type === 'toggle') {
                  const enabled = toggles[key] ?? field.enabled ?? false;
                  return (
                    <div key={key} className="flex items-center justify-between p-3 bg-ink-50 rounded-lg">
                      <span className="text-sm font-medium text-ink-700">{field.label}</span>
                      <button
                        onClick={() => setToggles({ ...toggles, [key]: !enabled })}
                        className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-brand-600' : 'bg-ink-300'}`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${enabled ? 'translate-x-5' : ''}`} />
                      </button>
                    </div>
                  );
                }
                if (field.type === 'select') {
                  return (
                    <Select
                      key={key}
                      label={field.label}
                      value={values[key] ?? field.value}
                      onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                    >
                      {field.options?.map((o) => <option key={o}>{o}</option>)}
                    </Select>
                  );
                }
                return (
                  <Input
                    key={key}
                    label={field.label}
                    value={values[key] ?? field.value}
                    onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-5 mt-5 border-t border-ink-100">
              <Button icon={<Save className="w-4 h-4" />} onClick={() => toast('success', 'Settings saved successfully.')}>Save Changes</Button>
              <Button variant="secondary" icon={<Plug className="w-4 h-4" />} onClick={() => toast('info', 'Testing connection…')}>Test Connection</Button>
              <Button variant="ghost" icon={<RotateCcw className="w-4 h-4" />} onClick={() => { setValues({}); setToggles({}); toast('info', 'Settings reset to defaults.'); }}>Reset</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
