import { type ReactNode } from 'react';
import {
  LayoutDashboard,
  FolderGit2,
  GitBranch,
  Rocket,
  Boxes,
  ShieldCheck,
  Container,
  Activity,
  ScrollText,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  ChevronDown,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import type { Route, EnvironmentName } from '@/types';
import { Toast } from '@/components/ui';

const navItems: { label: string; icon: LucideIcon; route: Route; match: string[] }[] = [
  { label: 'Dashboard', icon: LayoutDashboard, route: { name: 'dashboard' }, match: ['dashboard'] },
  { label: 'Projects', icon: FolderGit2, route: { name: 'projects' }, match: ['projects', 'create-project', 'project-overview', 'pipeline-builder'] },
  { label: 'Pipelines', icon: GitBranch, route: { name: 'pipelines' }, match: ['pipelines', 'pipeline-execution', 'pipeline-success'] },
  { label: 'Deployments', icon: Rocket, route: { name: 'deployments' }, match: ['deployments', 'deployment-center', 'deployment-progress', 'logs'] },
  { label: 'Kubernetes', icon: Boxes, route: { name: 'kubernetes', projectId: 'fitness-tracker' }, match: ['kubernetes'] },
  { label: 'Code Quality', icon: ShieldCheck, route: { name: 'code-quality', projectId: 'fitness-tracker' }, match: ['code-quality', 'quality-gate-failed'] },
  { label: 'Container Registry', icon: Container, route: { name: 'container-registry', projectId: 'fitness-tracker' }, match: ['container-registry'] },
  { label: 'Monitoring', icon: Activity, route: { name: 'monitoring', projectId: 'fitness-tracker' }, match: ['monitoring'] },
  { label: 'Logs', icon: ScrollText, route: { name: 'logs', pipelineId: '143' }, match: ['logs'] },
  { label: 'Alerts', icon: Bell, route: { name: 'alerts' }, match: ['alerts'] },
  { label: 'Settings', icon: Settings, route: { name: 'settings' }, match: ['settings'] },
];

const environments: EnvironmentName[] = ['Development', 'Staging', 'Production'];

function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-4 h-16 border-b border-ink-800">
      <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg">
        <Rocket className="w-5 h-5 text-white" />
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success-400 border-2 border-ink-900" />
      </div>
      <div>
        <h1 className="text-base font-extrabold text-white tracking-tight leading-none">DeployFlow</h1>
        <p className="text-[10px] text-ink-400 mt-0.5 leading-none">CI/CD Platform</p>
      </div>
    </div>
  );
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: { label: string; icon: LucideIcon; route: Route };
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 h-10 rounded-lg text-sm font-medium transition-all duration-150 group relative ${
        active
          ? 'bg-brand-600/20 text-white'
          : 'text-ink-400 hover:text-white hover:bg-ink-800/60'
      }`}
    >
      {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-brand-500" />}
      <Icon className={`w-[18px] h-[18px] ${active ? 'text-brand-400' : 'text-ink-500 group-hover:text-ink-300'}`} />
      {item.label}
    </button>
  );
}

function Sidebar() {
  const { route, navigate } = useNav();

  return (
    <aside className="w-64 bg-ink-900 flex flex-col h-screen sticky top-0 shrink-0 border-r border-ink-800">
      <Logo />
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-dark">
        {navItems.map((item) => (
          <NavButton
            key={item.label}
            item={item}
            active={item.match.includes(route.name)}
            onClick={() => navigate(item.route)}
          />
        ))}
      </nav>
      <div className="px-3 py-3 border-t border-ink-800 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 h-10 rounded-lg text-sm font-medium text-ink-400 hover:text-white hover:bg-ink-800/60 transition-colors">
          <HelpCircle className="w-[18px] h-[18px] text-ink-500" />
          Help
        </button>
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-ink-800/60 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
            DT
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">DevOps Team</p>
            <p className="text-xs text-ink-500 truncate">admin@deployflow.io</p>
          </div>
          <button
            onClick={() => navigate({ name: 'login' })}
            className="text-ink-500 hover:text-danger-400 transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function EnvironmentSelector() {
  const { environment, setEnvironment } = useNav();
  return (
    <div className="relative group">
      <button className="flex items-center gap-2 h-9 px-3 bg-white border border-ink-200 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-50 transition-colors">
        <span className={`w-2 h-2 rounded-full ${environment === 'Production' ? 'bg-success-500' : environment === 'Staging' ? 'bg-warning-500' : 'bg-brand-500'}`} />
        {environment}
        <ChevronDown className="w-4 h-4 text-ink-400" />
      </button>
      <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-ink-200 rounded-lg shadow-card-hover opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
        {environments.map((env) => (
          <button
            key={env}
            onClick={() => setEnvironment(env)}
            className="w-full flex items-center gap-2 px-3 h-10 text-sm font-medium text-ink-700 hover:bg-ink-50 first:rounded-t-lg last:rounded-b-lg transition-colors"
          >
            <span className={`w-2 h-2 rounded-full ${env === 'Production' ? 'bg-success-500' : env === 'Staging' ? 'bg-warning-500' : 'bg-brand-500'}`} />
            {env}
            {environment === env && <Check className="w-4 h-4 text-brand-600 ml-auto" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function Breadcrumb() {
  const { route } = useNav();
  const labels: Record<string, string[]> = {
    dashboard: ['Home', 'Dashboard'],
    projects: ['Home', 'Projects'],
    'create-project': ['Home', 'Projects', 'Create Project'],
    'project-overview': ['Home', 'Projects', 'Project Overview'],
    'pipeline-builder': ['Home', 'Projects', 'Pipeline Builder'],
    'pipeline-execution': ['Home', 'Pipelines', 'Execution'],
    'pipeline-success': ['Home', 'Pipelines', 'Success'],
    'code-quality': ['Home', 'Code Quality'],
    'quality-gate-failed': ['Home', 'Code Quality', 'Failed'],
    'container-registry': ['Home', 'Container Registry'],
    kubernetes: ['Home', 'Kubernetes'],
    'deployment-center': ['Home', 'Deployments', 'Deployment Center'],
    'deployment-progress': ['Home', 'Deployments', 'Progress'],
    monitoring: ['Home', 'Monitoring'],
    alerts: ['Home', 'Alerts'],
    deployments: ['Home', 'Deployments'],
    logs: ['Home', 'Logs'],
    pipelines: ['Home', 'Pipelines'],
    settings: ['Home', 'Settings'],
  };
  const crumbs = labels[route.name] ?? ['Home'];
  const pageTitle = crumbs[crumbs.length - 1];

  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-ink-500">
        {crumbs.map((c, i) => (
          <span key={c} className={i === crumbs.length - 1 ? 'text-ink-700 font-medium' : ''}>
            {i > 0 && <span className="mx-1 text-ink-300">/</span>}
            {c}
          </span>
        ))}
      </div>
      <h1 className="text-xl font-bold text-ink-900 mt-0.5">{pageTitle}</h1>
    </div>
  );
}

function TopNav() {
  return (
    <header className="h-16 bg-white border-b border-ink-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            placeholder="Search pipelines, projects, deployments…"
            className="w-72 h-9 pl-10 pr-3 text-sm bg-ink-50 border border-ink-200 rounded-lg text-ink-700 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white focus:border-brand-500 transition-all"
          />
        </div>
        <EnvironmentSelector />
        <button className="relative w-9 h-9 flex items-center justify-center bg-white border border-ink-200 rounded-lg text-ink-600 hover:bg-ink-50 transition-colors">
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger-500 ring-2 ring-white" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:ring-2 hover:ring-brand-300 transition-all">
          DT
        </div>
      </div>
    </header>
  );
}

function ToastContainer() {
  const { toasts, dismissToast } = useNav();
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onClose={() => dismissToast(t.id)} />
      ))}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-ink-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />
        <main className="flex-1 p-6 overflow-y-auto scrollbar-thin">
          <div className="max-w-[1400px] mx-auto animate-fade-in">{children}</div>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
