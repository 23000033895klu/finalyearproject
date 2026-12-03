import { useState } from 'react';
import {
  ShieldCheck,
  FlaskConical,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Play,
  FileText,
  AlertOctagon,
  ArrowLeft,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, Progress, SectionTitle } from '@/components/ui';

const testResults = [
  { name: 'test_user_registration', status: 'passed', duration: '0.03s' },
  { name: 'test_login_flow', status: 'passed', duration: '0.05s' },
  { name: 'test_workout_creation', status: 'passed', duration: '0.02s' },
  { name: 'test_progress_tracking', status: 'passed', duration: '0.04s' },
  { name: 'test_api_authentication', status: 'passed', duration: '0.08s' },
  { name: 'test_goal_setting', status: 'passed', duration: '0.03s' },
  { name: 'test_notification_system', status: 'failed', duration: '0.12s', error: 'AssertionError: expected 200, got 500' },
  { name: 'test_data_export', status: 'failed', duration: '0.15s', error: 'TimeoutError: Request exceeded 5s limit' },
  { name: 'test_social_sharing', status: 'failed', duration: '0.09s', error: 'KeyError: user_id not found' },
  { name: 'test_premium_features', status: 'failed', duration: '0.11s', error: 'ConnectionError: Database unreachable' },
];

const sonarMetrics = [
  { label: 'Bugs', value: '0', icon: AlertOctagon, status: 'good' },
  { label: 'Vulnerabilities', value: '1', icon: ShieldCheck, status: 'warning' },
  { label: 'Code Smells', value: '8', icon: AlertTriangle, status: 'warning' },
  { label: 'Duplications', value: '2.1%', icon: FileText, status: 'good' },
];

const gradeMetrics = [
  { label: 'Maintainability', grade: 'A', color: 'text-success-600', bg: 'bg-success-50' },
  { label: 'Security', grade: 'A', color: 'text-success-600', bg: 'bg-success-50' },
  { label: 'Reliability', grade: 'A', color: 'text-success-600', bg: 'bg-success-50' },
];

export function CodeQualityScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();
  const [showFailed, setShowFailed] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Code Quality</h1>
          <p className="text-sm text-ink-500 mt-1">Unit testing and SonarQube code quality analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<Play className="w-4 h-4" />} onClick={() => toast('info', 'Running unit tests…')}>Run Tests</Button>
          <Button variant="secondary" icon={<ShieldCheck className="w-4 h-4" />} onClick={() => toast('info', 'Running SonarQube analysis…')}>Run SonarQube</Button>
        </div>
      </div>

      {/* Unit Testing */}
      <Card className="p-5">
        <SectionTitle title="Unit Testing" subtitle="Automated test results for fitness-tracker" action={<Badge variant="success" size="sm" label="94% COVERAGE" />} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Total Tests', value: '156', color: 'text-ink-900' },
            { label: 'Passed', value: '152', color: 'text-success-600' },
            { label: 'Failed', value: '4', color: 'text-danger-600' },
            { label: 'Coverage', value: '94%', color: 'text-brand-600' },
          ].map((m) => (
            <div key={m.label} className="p-4 bg-ink-50 rounded-lg">
              <p className="text-xs text-ink-500">{m.label}</p>
              <p className={`text-2xl font-extrabold mt-1 ${m.color}`}>{m.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-ink-600">Test Pass Rate</span>
            <span className="text-xs font-bold text-ink-900">97.4%</span>
          </div>
          <Progress value={97.4} color="success" animated />
        </div>
        <div className="flex gap-2 mt-4">
          <Button variant="secondary" size="sm" icon={<FileText className="w-3.5 h-3.5" />} onClick={() => toast('info', 'Generating test report…')}>View Report</Button>
          <Button variant="danger" size="sm" icon={<XCircle className="w-3.5 h-3.5" />} onClick={() => setShowFailed(true)}>View Failed Tests</Button>
        </div>
      </Card>

      {/* SonarQube */}
      <Card className="p-5">
        <SectionTitle
          title="SonarQube Analysis"
          subtitle="Code quality and security metrics"
          action={<Badge variant="success" label="QUALITY GATE PASSED" />}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {sonarMetrics.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className={`p-4 rounded-lg border ${m.status === 'good' ? 'bg-success-50 border-success-200' : 'bg-warning-50 border-warning-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`w-4 h-4 ${m.status === 'good' ? 'text-success-600' : 'text-warning-600'}`} />
                  <span className="text-xs text-ink-600">{m.label}</span>
                </div>
                <p className={`text-2xl font-extrabold ${m.status === 'good' ? 'text-success-700' : 'text-warning-700'}`}>{m.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          {gradeMetrics.map((g) => (
            <div key={g.label} className={`p-4 rounded-lg ${g.bg} text-center`}>
              <p className="text-xs text-ink-600 mb-1">{g.label}</p>
              <p className={`text-4xl font-extrabold ${g.color}`}>{g.grade}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mt-4">
          <Button variant="secondary" size="sm" icon={<FileText className="w-3.5 h-3.5" />} onClick={() => toast('info', 'Opening SonarQube report…')}>View Report</Button>
        </div>
      </Card>

      {/* Failed test details modal */}
      {showFailed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowFailed(false)} />
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-ink-200 animate-scale-in max-h-[80vh] overflow-y-auto scrollbar-thin">
            <div className="flex items-start justify-between p-6 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-danger-50 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-danger-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink-900">Failed Test Details</h2>
                  <p className="text-sm text-ink-500">4 of 156 tests failed</p>
                </div>
              </div>
              <button onClick={() => setShowFailed(false)} className="text-ink-400 hover:text-ink-700 hover:bg-ink-100 rounded-lg p-1.5 transition-colors">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 pb-6 space-y-2">
              {testResults.filter((t) => t.status === 'failed').map((t) => (
                <div key={t.name} className="p-3 bg-danger-50 border border-danger-200 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-mono font-semibold text-ink-800">{t.name}</span>
                    <span className="text-xs text-ink-500">{t.duration}</span>
                  </div>
                  <p className="text-xs font-mono text-danger-700">{t.error}</p>
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <Button variant="secondary" size="sm" onClick={() => setShowFailed(false)}>Close</Button>
                <Button size="sm" icon={<Play className="w-3.5 h-3.5" />} onClick={() => { setShowFailed(false); toast('info', 'Re-running failed tests…'); }}>Re-run Tests</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function QualityGateFailedScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();

  const failedMetrics = [
    { label: 'Bugs', value: '3', icon: AlertOctagon, severity: 'danger' },
    { label: 'Vulnerabilities', value: '5', icon: ShieldCheck, severity: 'danger' },
    { label: 'Code Smells', value: '24', icon: AlertTriangle, severity: 'warning' },
    { label: 'Coverage', value: '71%', icon: FlaskConical, severity: 'danger' },
    { label: 'Duplications', value: '8.4%', icon: FileText, severity: 'warning' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="p-8 border-danger-200 bg-danger-50/30">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-danger-100 flex items-center justify-center shrink-0">
            <XCircle className="w-8 h-8 text-danger-600" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-danger-700">Quality Gate Failed</h1>
            <p className="text-sm text-ink-600 mt-1">Security issues detected. Code cannot continue to deployment until the quality gate passes.</p>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Failed Metrics" subtitle="Metrics that did not meet the quality gate threshold" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {failedMetrics.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className={`p-4 rounded-lg border ${m.severity === 'danger' ? 'bg-danger-50 border-danger-200' : 'bg-warning-50 border-warning-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`w-4 h-4 ${m.severity === 'danger' ? 'text-danger-600' : 'text-warning-600'}`} />
                  <span className="text-xs text-ink-600">{m.label}</span>
                </div>
                <p className={`text-2xl font-extrabold ${m.severity === 'danger' ? 'text-danger-700' : 'text-warning-700'}`}>{m.value}</p>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="text-sm font-bold text-ink-900 mb-3">Recommended Actions</h2>
        <div className="space-y-2">
          {[
            'Fix 3 bugs detected in src/models/user.py and src/api/routes.py',
            'Address 5 security vulnerabilities in dependencies (upgrade requests, flask, sqlalchemy)',
            'Increase test coverage from 71% to at least 80% by adding tests for API endpoints',
            'Reduce code duplications from 8.4% to below 5% by refactoring shared logic',
          ].map((action, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-ink-50 rounded-lg">
              <div className="w-6 h-6 rounded-full bg-danger-100 text-danger-700 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</div>
              <p className="text-sm text-ink-700">{action}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex items-center gap-2">
        <Button variant="secondary" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => navigate({ name: 'code-quality', projectId })}>Back to Pipeline</Button>
        <Button variant="secondary" icon={<FileText className="w-4 h-4" />} onClick={() => toast('info', 'Opening detailed issue report…')}>View Issues</Button>
        <Button icon={<RotateCcw className="w-4 h-4" />} onClick={() => { toast('info', 'Running SonarQube analysis again…'); navigate({ name: 'code-quality', projectId }); }}>Run Analysis Again</Button>
      </div>
    </div>
  );
}
