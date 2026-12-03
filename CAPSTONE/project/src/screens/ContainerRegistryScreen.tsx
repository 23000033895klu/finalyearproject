import { useState } from 'react';
import {
  Container,
  Plus,
  UploadCloud,
  Rocket,
  FileText,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import { useNav } from '@/nav';
import { Button, Card, Badge, SectionTitle } from '@/components/ui';
import { dockerImages } from '@/data';
import type { DockerImage } from '@/types';

const statusBadge: Record<DockerImage['status'], { variant: 'success' | 'running' | 'neutral'; label: string }> = {
  latest: { variant: 'running', label: 'LATEST' },
  stable: { variant: 'success', label: 'STABLE' },
  deprecated: { variant: 'neutral', label: 'DEPRECATED' },
};

export function ContainerRegistryScreen({ projectId }: { projectId: string }) {
  const { navigate, toast } = useNav();
  const [images] = useState<DockerImage[]>(dockerImages);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900">Container Registry</h1>
          <p className="text-sm text-ink-500 mt-1">Repository: <span className="font-mono text-ink-700">fitness-tracker</span></p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => toast('info', 'Building new container image…')}>Build Image</Button>
      </div>

      {/* Registry info */}
      <Card className="p-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center">
            <Container className="w-6 h-6 text-brand-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-bold text-ink-900">AWS Elastic Container Registry</h2>
            <p className="text-xs text-ink-500 mt-0.5">123456789.dkr.ecr.us-east-1.amazonaws.com/fitness-tracker</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-center">
              <p className="text-xs text-ink-500">Images</p>
              <p className="font-bold text-ink-900">{images.length}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-ink-500">Total Size</p>
              <p className="font-bold text-ink-900">560 MB</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Image cards */}
      <div>
        <SectionTitle title="Container Images" subtitle="All tagged images for this repository" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {images.map((img) => {
            const badge = statusBadge[img.status];
            return (
              <Card key={img.id} className="p-5 hover:shadow-card-hover transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${img.status === 'latest' ? 'bg-brand-50' : img.status === 'stable' ? 'bg-success-50' : 'bg-ink-100'}`}>
                      <Container className={`w-5 h-5 ${img.status === 'latest' ? 'text-brand-600' : img.status === 'stable' ? 'text-success-600' : 'text-ink-400'}`} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-ink-900 font-mono">{img.tag}</h3>
                      <p className="text-xs text-ink-500 mt-0.5">{img.created}</p>
                    </div>
                  </div>
                  <Badge variant={badge.variant} size="sm" label={badge.label} />
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="p-2 bg-ink-50 rounded-lg text-center">
                    <p className="text-[10px] text-ink-500">Size</p>
                    <p className="text-sm font-semibold text-ink-800">{img.size}</p>
                  </div>
                  <div className="p-2 bg-ink-50 rounded-lg text-center">
                    <p className="text-[10px] text-ink-500">Environment</p>
                    <p className="text-sm font-semibold text-ink-800">{img.environment.slice(0, 4)}</p>
                  </div>
                  <div className="p-2 bg-ink-50 rounded-lg text-center">
                    <p className="text-[10px] text-ink-500">Status</p>
                    <p className={`text-sm font-semibold ${img.status === 'deprecated' ? 'text-ink-500' : 'text-success-600'}`}>{img.status === 'deprecated' ? 'Old' : 'OK'}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" icon={<UploadCloud className="w-3.5 h-3.5" />} onClick={() => toast('success', `Image ${img.tag} pushed to registry.`)}>Push</Button>
                  <Button size="sm" icon={<Rocket className="w-3.5 h-3.5" />} onClick={() => navigate({ name: 'deployment-progress', version: img.tag, environment: img.environment })}>Deploy</Button>
                  <Button variant="ghost" size="sm" icon={<FileText className="w-3.5 h-3.5" />} onClick={() => toast('info', `Viewing details for ${img.tag}`)}>Details</Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
