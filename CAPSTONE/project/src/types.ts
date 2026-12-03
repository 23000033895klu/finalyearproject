export type StageStatus = 'queued' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped';
export type DeploymentStatus = 'success' | 'running' | 'failed' | 'warning' | 'queued' | 'cancelled';
export type HealthStatus = 'healthy' | 'degraded' | 'down';
export type EnvironmentName = 'Development' | 'Staging' | 'Production';
export type AlertSeverity = 'red' | 'yellow' | 'green';

export type Route =
  | { name: 'login' }
  | { name: 'dashboard' }
  | { name: 'projects' }
  | { name: 'create-project' }
  | { name: 'project-overview'; projectId: string }
  | { name: 'pipeline-builder'; projectId: string }
  | { name: 'pipeline-execution'; projectId: string; pipelineId: string }
  | { name: 'pipeline-success'; pipelineId: string }
  | { name: 'code-quality'; projectId: string }
  | { name: 'quality-gate-failed'; projectId: string }
  | { name: 'container-registry'; projectId: string }
  | { name: 'kubernetes'; projectId: string }
  | { name: 'deployment-center' }
  | { name: 'deployment-progress'; version: string; environment: EnvironmentName }
  | { name: 'monitoring'; projectId: string }
  | { name: 'alerts' }
  | { name: 'deployments' }
  | { name: 'logs'; pipelineId: string }
  | { name: 'pipelines' }
  | { name: 'settings' };

export interface PipelineStage {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: StageStatus;
  duration?: string;
  timestamp?: string;
}

export interface Project {
  id: string;
  name: string;
  framework: string;
  repository: string;
  branch: string;
  environment: EnvironmentName;
  health: HealthStatus;
  lastDeployment: string;
  pipelineStatus: DeploymentStatus;
  deploymentStatus: DeploymentStatus;
  version: string;
  description: string;
}

export interface DockerImage {
  id: string;
  tag: string;
  created: string;
  size: string;
  status: 'stable' | 'latest' | 'deprecated';
  environment: EnvironmentName;
  projectId: string;
}

export interface Pod {
  id: string;
  name: string;
  status: 'Running' | 'Pending' | 'Failed' | 'CrashLoopBackOff';
  cpu: number;
  memory: number;
  age: string;
}

export interface DeploymentRecord {
  id: string;
  number: string;
  version: string;
  environment: EnvironmentName;
  status: DeploymentStatus;
  triggeredBy: string;
  duration: string;
  time: string;
  projectId: string;
}

export interface AlertItem {
  id: string;
  severity: AlertSeverity;
  title: string;
  source: string;
  message: string;
  time: string;
}

export interface LogLine {
  time: string;
  message: string;
  level: 'info' | 'success' | 'warning' | 'error';
}

export interface MetricCard {
  label: string;
  value: string;
  unit?: string;
  trend?: 'up' | 'down' | 'flat';
  trendValue?: string;
  status?: 'good' | 'warning' | 'danger';
}
