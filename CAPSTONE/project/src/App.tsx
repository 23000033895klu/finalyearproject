import { NavProvider, useNav } from '@/nav';
import { AppShell } from '@/components/AppShell';
import { LoginScreen } from '@/screens/LoginScreen';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { ProjectsScreen, CreateProjectScreen } from '@/screens/ProjectsScreen';
import { ProjectOverviewScreen } from '@/screens/ProjectOverviewScreen';
import { PipelineBuilderScreen } from '@/screens/PipelineBuilderScreen';
import { PipelineExecutionScreen, PipelineSuccessScreen } from '@/screens/PipelineScreens';
import { CodeQualityScreen, QualityGateFailedScreen } from '@/screens/CodeQualityScreen';
import { ContainerRegistryScreen } from '@/screens/ContainerRegistryScreen';
import { KubernetesScreen } from '@/screens/KubernetesScreen';
import { DeploymentCenterScreen, DeploymentProgressScreen } from '@/screens/DeploymentScreens';
import { MonitoringScreen } from '@/screens/MonitoringScreen';
import { AlertsScreen } from '@/screens/AlertsScreen';
import { DeploymentHistoryScreen, DeploymentLogsScreen, PipelinesScreen } from '@/screens/HistoryLogsScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';

function Router() {
  const { route } = useNav();

  if (route.name === 'login') return <LoginScreen />;

  return (
    <AppShell>
      {route.name === 'dashboard' && <DashboardScreen />}
      {route.name === 'projects' && <ProjectsScreen />}
      {route.name === 'create-project' && <CreateProjectScreen />}
      {route.name === 'project-overview' && <ProjectOverviewScreen projectId={route.projectId} />}
      {route.name === 'pipeline-builder' && <PipelineBuilderScreen projectId={route.projectId} />}
      {route.name === 'pipeline-execution' && <PipelineExecutionScreen projectId={route.projectId} pipelineId={route.pipelineId} />}
      {route.name === 'pipeline-success' && <PipelineSuccessScreen pipelineId={route.pipelineId} />}
      {route.name === 'code-quality' && <CodeQualityScreen projectId={route.projectId} />}
      {route.name === 'quality-gate-failed' && <QualityGateFailedScreen projectId={route.projectId} />}
      {route.name === 'container-registry' && <ContainerRegistryScreen projectId={route.projectId} />}
      {route.name === 'kubernetes' && <KubernetesScreen projectId={route.projectId} />}
      {route.name === 'deployment-center' && <DeploymentCenterScreen />}
      {route.name === 'deployment-progress' && <DeploymentProgressScreen version={route.version} environment={route.environment} />}
      {route.name === 'monitoring' && <MonitoringScreen projectId={route.projectId} />}
      {route.name === 'alerts' && <AlertsScreen />}
      {route.name === 'deployments' && <DeploymentHistoryScreen />}
      {route.name === 'logs' && <DeploymentLogsScreen pipelineId={route.pipelineId} />}
      {route.name === 'pipelines' && <PipelinesScreen />}
      {route.name === 'settings' && <SettingsScreen />}
    </AppShell>
  );
}

function App() {
  return (
    <NavProvider>
      <Router />
    </NavProvider>
  );
}

export default App;
