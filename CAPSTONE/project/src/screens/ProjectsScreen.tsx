import { useState } from 'react';
import {
  Plus,
  GitBranch,
  Clock,
  MoreVertical,
  ChevronRight,
  Play,
  FolderGit2,
  FlaskConical,
  Package,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, StatusDot, Input, Select, Modal } from '@/components/ui';
import { projects } from '@/data';
import type { Project } from '@/types';

const frameworkIcons: Record<string, LucideIcon> = {
  Flask: FlaskConical,
  Python: Package,
};

function ProjectCard({ project }: { project: Project }) {
  const { navigate, toast } = useNav();
  const [menuOpen, setMenuOpen] = useState(false);
  const Icon = frameworkIcons[project.framework] ?? FolderGit2;

  return (
    <Card className="p-5 hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center">
            <Icon className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-ink-900">{project.name}</h3>
            <p className="text-xs text-ink-500 mt-0.5">{project.framework}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={project.health === 'healthy' ? 'healthy' : 'degraded'} size="sm" />
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-ink-400 hover:text-ink-700 hover:bg-ink-100 rounded-lg p-1.5 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-ink-200 rounded-lg shadow-card-hover z-20 py-1 animate-slide-down">
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50 transition-colors" onClick={() => navigate({ name: 'project-overview', projectId: project.id })}>
                    <ChevronRight className="w-4 h-4" /> Open Project
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50 transition-colors" onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId: project.id, pipelineId: '143' }); }}>
                    <Play className="w-4 h-4" /> Run Pipeline
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50 transition-colors" onClick={() => navigate({ name: 'pipeline-builder', projectId: project.id })}>
                    <GitBranch className="w-4 h-4" /> Edit Pipeline
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-2.5 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <GitBranch className="w-4 h-4 text-ink-400 shrink-0" />
          <span className="text-ink-500 truncate">{project.repository}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <GitBranch className="w-4 h-4 text-ink-400 shrink-0" />
          <span className="text-ink-500">Branch: <span className="text-ink-700 font-medium">{project.branch}</span></span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-ink-400 shrink-0" />
          <span className="text-ink-500">Last deployment: <span className="text-ink-700 font-medium">{project.lastDeployment}</span></span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-ink-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <StatusDot status={project.pipelineStatus === 'success' ? 'success' : project.pipelineStatus === 'running' ? 'running' : 'warning'} />
            <span className="text-xs text-ink-600">Pipeline</span>
          </div>
          <div className="flex items-center gap-1.5">
            <StatusDot status={project.deploymentStatus === 'success' ? 'success' : project.deploymentStatus === 'running' ? 'running' : 'warning'} />
            <span className="text-xs text-ink-600">Deploy</span>
          </div>
          <span className="text-xs font-medium text-ink-500">{project.version}</span>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <Button variant="secondary" size="sm" className="flex-1" onClick={() => navigate({ name: 'project-overview', projectId: project.id })}>
          Open Project
        </Button>
        <Button size="sm" className="flex-1" icon={<Play className="w-3.5 h-3.5" />} onClick={() => { toast('success', 'Pipeline started successfully.'); navigate({ name: 'pipeline-execution', projectId: project.id, pipelineId: '143' }); }}>
          Run Pipeline
        </Button>
      </div>
    </Card>
  );
}

export function ProjectsScreen() {
  const { navigate } = useNav();
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Projects</h1>
          <p className="text-sm text-ink-500 mt-1">{projects.length} projects · Manage your deployment pipelines</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => navigate({ name: 'create-project' })}>
          Create Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

export function CreateProjectScreen() {
  const { navigate, toast } = useNav();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    repo: '',
    branch: 'main',
    framework: 'Flask',
    environment: 'Production',
    buildCmd: 'npm run build',
    testCmd: 'npm test',
    dockerfilePath: './Dockerfile',
  });

  const handleCreate = () => {
    setShowModal(false);
    toast('success', 'Project created successfully.');
    navigate({ name: 'project-overview', projectId: 'fitness-tracker' });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900">Create Project</h1>
        <p className="text-sm text-ink-500 mt-1">Connect a repository and configure your deployment pipeline.</p>
      </div>

      <Card className="p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Project Name" placeholder="My Awesome App" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Repository URL" placeholder="github.com/company/repo" icon={<GitBranch className="w-4 h-4" />} value={form.repo} onChange={(e) => setForm({ ...form, repo: e.target.value })} />
          <Input label="Branch" placeholder="main" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
          <Select label="Application Framework" value={form.framework} onChange={(e) => setForm({ ...form, framework: e.target.value })}>
            <option>Flask</option>
            <option>Python</option>
            <option>Node.js</option>
            <option>React</option>
            <option>Go</option>
            <option>Java</option>
          </Select>
          <Select label="Environment" value={form.environment} onChange={(e) => setForm({ ...form, environment: e.target.value })}>
            <option>Development</option>
            <option>Staging</option>
            <option>Production</option>
          </Select>
          <Input label="Build Command" placeholder="npm run build" value={form.buildCmd} onChange={(e) => setForm({ ...form, buildCmd: e.target.value })} />
          <Input label="Test Command" placeholder="npm test" value={form.testCmd} onChange={(e) => setForm({ ...form, testCmd: e.target.value })} />
          <Input label="Dockerfile Path" placeholder="./Dockerfile" value={form.dockerfilePath} onChange={(e) => setForm({ ...form, dockerfilePath: e.target.value })} />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1.5">Kubernetes Configuration</label>
          <textarea
            className="w-full h-24 px-3 py-2 text-sm font-mono bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white focus:border-brand-500 transition-all resize-none"
            placeholder={'replicas: 6\nnamespace: production\nstrategy: RollingUpdate'}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-ink-100">
          <Button variant="secondary" onClick={() => navigate({ name: 'projects' })}>Cancel</Button>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)} disabled={!form.name}>Create Project</Button>
        </div>
      </Card>

      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Confirm Project Creation"
        subtitle="Review your project configuration before creating."
        icon={<div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center"><FolderGit2 className="w-5 h-5 text-brand-600" /></div>}
      >
        <div className="space-y-3">
          <div className="p-4 bg-ink-50 rounded-lg space-y-2">
            {[
              ['Project Name', form.name || 'Fitness Tracker'],
              ['Repository', form.repo || 'github.com/deployflow/fitness-tracker'],
              ['Branch', form.branch],
              ['Framework', form.framework],
              ['Environment', form.environment],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between text-sm">
                <span className="text-ink-500">{k}</span>
                <span className="font-semibold text-ink-800">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button icon={<Plus className="w-4 h-4" />} onClick={handleCreate}>Confirm & Create</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
