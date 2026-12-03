import type {
  Project,
  DockerImage,
  Pod,
  DeploymentRecord,
  AlertItem,
  LogLine,
  PipelineStage,
} from './types';

export const projects: Project[] = [
  {
    id: 'fitness-tracker',
    name: 'Fitness Tracker',
    framework: 'Flask',
    repository: 'github.com/deployflow/fitness-tracker',
    branch: 'main',
    environment: 'Production',
    health: 'healthy',
    lastDeployment: '10:42 AM',
    pipelineStatus: 'success',
    deploymentStatus: 'success',
    version: 'v1.4.3',
    description: 'Fitness tracking application with workout logging and progress analytics.',
  },
  {
    id: 'inventory-api',
    name: 'Inventory API',
    framework: 'Python',
    repository: 'github.com/deployflow/inventory-api',
    branch: 'develop',
    environment: 'Staging',
    health: 'healthy',
    lastDeployment: '09:48 AM',
    pipelineStatus: 'running',
    deploymentStatus: 'running',
    version: 'v2.1.0',
    description: 'RESTful inventory management API with real-time stock synchronization.',
  },
  {
    id: 'payment-service',
    name: 'Payment Service',
    framework: 'Python',
    repository: 'github.com/deployflow/payment-service',
    branch: 'main',
    environment: 'Production',
    health: 'degraded',
    lastDeployment: '08:15 AM',
    pipelineStatus: 'warning',
    deploymentStatus: 'warning',
    version: 'v3.0.2',
    description: 'Payment processing microservice handling transactions and refunds.',
  },
];

export const pipelineStages: PipelineStage[] = [
  { id: 'source', name: 'Source', description: 'Pull source code from repository', icon: 'GitCommit', status: 'success', duration: '3s', timestamp: '10:41:02' },
  { id: 'build', name: 'Build', description: 'Compile application and dependencies', icon: 'Hammer', status: 'success', duration: '28s', timestamp: '10:41:05' },
  { id: 'unit-test', name: 'Unit Tests', description: 'Run automated unit tests', icon: 'FlaskConical', status: 'success', duration: '42s', timestamp: '10:41:33' },
  { id: 'sonarqube', name: 'SonarQube', description: 'Analyze code quality and security', icon: 'ShieldCheck', status: 'success', duration: '19s', timestamp: '10:42:15' },
  { id: 'docker-build', name: 'Docker Build', description: 'Build and package application', icon: 'Container', status: 'success', duration: '35s', timestamp: '10:42:34' },
  { id: 'push-image', name: 'Push Image', description: 'Push image to container registry', icon: 'UploadCloud', status: 'success', duration: '12s', timestamp: '10:43:09' },
  { id: 'k8s-staging', name: 'Kubernetes Staging', description: 'Deploy application to staging', icon: 'Boxes', status: 'running', duration: '—', timestamp: '10:43:21' },
  { id: 'production', name: 'Production', description: 'Deploy to production environment', icon: 'Rocket', status: 'queued', duration: '—', timestamp: '—' },
  { id: 'monitoring', name: 'Monitoring', description: 'Enable monitoring and alerting', icon: 'Activity', status: 'queued', duration: '—', timestamp: '—' },
];

export const dockerImages: DockerImage[] = [
  { id: 'img-143', tag: 'v1.4.3', created: '2 hours ago', size: '142 MB', status: 'latest', environment: 'Production', projectId: 'fitness-tracker' },
  { id: 'img-142', tag: 'v1.4.2', created: '5 hours ago', size: '141 MB', status: 'stable', environment: 'Production', projectId: 'fitness-tracker' },
  { id: 'img-141', tag: 'v1.4.1', created: '1 day ago', size: '139 MB', status: 'stable', environment: 'Staging', projectId: 'fitness-tracker' },
  { id: 'img-140', tag: 'v1.4.0', created: '3 days ago', size: '138 MB', status: 'deprecated', environment: 'Production', projectId: 'fitness-tracker' },
];

export const pods: Pod[] = [
  { id: 'pod-1', name: 'fitness-app-01', status: 'Running', cpu: 42, memory: 51, age: '2h' },
  { id: 'pod-2', name: 'fitness-app-02', status: 'Running', cpu: 38, memory: 48, age: '2h' },
  { id: 'pod-3', name: 'fitness-app-03', status: 'Running', cpu: 41, memory: 52, age: '2h' },
  { id: 'pod-4', name: 'fitness-app-04', status: 'Running', cpu: 35, memory: 47, age: '2h' },
  { id: 'pod-5', name: 'fitness-app-05', status: 'Running', cpu: 44, memory: 53, age: '2h' },
  { id: 'pod-6', name: 'fitness-app-06', status: 'Running', cpu: 39, memory: 49, age: '2h' },
];

export const deployments: DeploymentRecord[] = [
  { id: 'd1', number: '#143', version: 'v1.4.3', environment: 'Production', status: 'success', triggeredBy: 'Git Push', duration: '2m 41s', time: '10:42 AM', projectId: 'fitness-tracker' },
  { id: 'd2', number: '#142', version: 'v1.4.2', environment: 'Production', status: 'success', triggeredBy: 'Manual', duration: '2m 34s', time: '10:15 AM', projectId: 'fitness-tracker' },
  { id: 'd3', number: '#141', version: 'v1.4.1', environment: 'Staging', status: 'success', triggeredBy: 'Git Push', duration: '2m 10s', time: '09:48 AM', projectId: 'fitness-tracker' },
  { id: 'd4', number: '#140', version: 'v1.4.0', environment: 'Production', status: 'failed', triggeredBy: 'Git Push', duration: '1m 32s', time: '09:20 AM', projectId: 'fitness-tracker' },
  { id: 'd5', number: '#139', version: 'v1.3.9', environment: 'Staging', status: 'success', triggeredBy: 'Manual', duration: '2m 05s', time: '08:45 AM', projectId: 'fitness-tracker' },
  { id: 'd6', number: '#138', version: 'v1.3.8', environment: 'Production', status: 'success', triggeredBy: 'Git Push', duration: '2m 18s', time: '08:15 AM', projectId: 'fitness-tracker' },
];

export const alerts: AlertItem[] = [
  {
    id: 'a1',
    severity: 'red',
    title: 'High Memory Usage',
    source: 'Production / Pod-03',
    message: 'Memory usage exceeded threshold of 80%. Currently at 84%.',
    time: '5 min ago',
  },
  {
    id: 'a2',
    severity: 'yellow',
    title: 'High Request Latency',
    source: 'Production',
    message: 'Latency increased above configured threshold of 200ms. P95 at 247ms.',
    time: '23 min ago',
  },
  {
    id: 'a3',
    severity: 'green',
    title: 'Deployment Completed',
    source: 'Production v1.4.3',
    message: 'Production deployment of v1.4.3 completed successfully. All health checks passed.',
    time: '1 hour ago',
  },
];

export const deploymentLogs: LogLine[] = [
  { time: '10:41:02', message: 'Starting deployment pipeline #143', level: 'info' },
  { time: '10:41:05', message: 'Pulling container image fitness-tracker:v1.4.3', level: 'info' },
  { time: '10:41:10', message: 'Image pulled successfully (142 MB)', level: 'success' },
  { time: '10:41:15', message: 'Creating deployment in namespace production', level: 'info' },
  { time: '10:41:22', message: 'Starting 6 pod replicas', level: 'info' },
  { time: '10:41:28', message: 'Pod fitness-app-01 started', level: 'success' },
  { time: '10:41:30', message: 'Pod fitness-app-02 started', level: 'success' },
  { time: '10:41:33', message: 'Pod fitness-app-03 started', level: 'success' },
  { time: '10:41:35', message: 'Running health checks on all pods', level: 'info' },
  { time: '10:41:42', message: 'Health checks passed for 6/6 pods', level: 'success' },
  { time: '10:41:48', message: 'Rolling update started — routing 25% traffic', level: 'info' },
  { time: '10:42:05', message: 'Rolling update — 50% traffic switched', level: 'info' },
  { time: '10:42:22', message: 'Rolling update — 75% traffic switched', level: 'info' },
  { time: '10:42:38', message: 'Rolling update — 100% traffic switched', level: 'info' },
  { time: '10:42:43', message: 'Deployment completed successfully', level: 'success' },
  { time: '10:42:44', message: 'Monitoring and alerting configured', level: 'success' },
];

export const pipelineBuilderStages: PipelineStage[] = [
  { id: 'source', name: 'Source', description: 'Pull source code from repository', icon: 'GitCommit', status: 'success' },
  { id: 'build', name: 'Build', description: 'Compile application and dependencies', icon: 'Hammer', status: 'success' },
  { id: 'unit-test', name: 'Unit Test', description: 'Run automated unit tests', icon: 'FlaskConical', status: 'success' },
  { id: 'sonarqube', name: 'SonarQube', description: 'Analyze code quality and security', icon: 'ShieldCheck', status: 'success' },
  { id: 'docker-build', name: 'Docker Build', description: 'Build and package application', icon: 'Container', status: 'success' },
  { id: 'push-image', name: 'Push Image', description: 'Push image to container registry', icon: 'UploadCloud', status: 'success' },
  { id: 'k8s-staging', name: 'Kubernetes Staging', description: 'Deploy application to staging cluster', icon: 'Boxes', status: 'success' },
  { id: 'production', name: 'Production', description: 'Deploy to production environment', icon: 'Rocket', status: 'success' },
  { id: 'monitoring', name: 'Monitoring', description: 'Enable monitoring and alerting', icon: 'Activity', status: 'success' },
];

export const deploymentProgressStages = [
  { id: 'pull', name: 'Pull Image', status: 'success' as const },
  { id: 'create', name: 'Create Pods', status: 'success' as const },
  { id: 'health', name: 'Health Check', status: 'success' as const },
  { id: 'rolling', name: 'Rolling Update', status: 'running' as const },
  { id: 'traffic', name: 'Traffic Switch', status: 'queued' as const },
  { id: 'complete', name: 'Completed', status: 'queued' as const },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
