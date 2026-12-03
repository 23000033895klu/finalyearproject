import { useState } from 'react';
import { Rocket, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Boxes, Activity, GitBranch } from 'lucide-react';
import { useNav } from '@/nav';
import { Button } from '@/components/ui';

export function LoginScreen() {
  const { navigate, toast } = useNav();
  const [email, setEmail] = useState('admin@deployflow.io');
  const [password, setPassword] = useState('deployflow');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast('success', mode === 'login' ? 'Welcome back to DeployFlow.' : 'Account created successfully.');
      navigate({ name: 'dashboard' });
    }, 900);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side — branding */}
      <div className="hidden lg:flex lg:w-[55%] bg-ink-950 relative overflow-hidden flex-col justify-between p-12 bg-grid-dark">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/30 via-ink-950 to-ink-950" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-success-600/10 rounded-full blur-[100px]" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight">DeployFlow</h1>
            <p className="text-xs text-ink-400">Automated Software Deployment & Intelligent CI/CD</p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <h2 className="text-4xl font-extrabold text-white leading-tight tracking-tight">
            Ship code with confidence.
          </h2>
          <p className="text-lg text-ink-300 mt-4 leading-relaxed">
            Automate build, testing, security analysis, containerization, deployment and monitoring from one platform.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: GitBranch, title: 'Automated CI/CD Pipelines', desc: 'Build, test, and deploy with every commit.' },
              { icon: ShieldCheck, title: 'Code Quality Gates', desc: 'SonarQube analysis blocks bad code from production.' },
              { icon: Boxes, title: 'Kubernetes Native', desc: 'Deploy, scale, and rollback on any cluster.' },
              { icon: Activity, title: 'Real-time Monitoring', desc: 'Observe health, latency, and errors as they happen.' },
            ].map((f) => (
              <div key={f.title} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-ink-800/80 border border-ink-700 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{f.title}</p>
                  <p className="text-xs text-ink-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-ink-500">
          <span>SOC 2 Type II</span>
          <span className="w-1 h-1 rounded-full bg-ink-600" />
          <span>GDPR Ready</span>
          <span className="w-1 h-1 rounded-full bg-ink-600" />
          <span>99.9% Uptime SLA</span>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-ink-50">
        <div className="w-full max-w-md animate-slide-up">
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-extrabold text-ink-900">DeployFlow</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-card-hover border border-ink-200 p-8">
            <h2 className="text-2xl font-bold text-ink-900">
              {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              {mode === 'login'
                ? 'Welcome back. Enter your credentials to continue.'
                : 'Start automating your deployments in minutes.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-10 pr-3 text-sm bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white focus:border-brand-500 transition-all"
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-10 text-sm bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white focus:border-brand-500 transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {mode === 'login' && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-sm text-ink-600">Remember me</span>
                  </label>
                  <button type="button" className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              <Button type="submit" size="lg" loading={loading} className="w-full">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </Button>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-ink-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-white text-xs text-ink-500">or continue with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full h-11 flex items-center justify-center gap-2.5 text-sm font-semibold text-ink-700 bg-white border border-ink-200 rounded-lg hover:bg-ink-50 transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                Continue with GitHub
              </button>
            </form>

            <p className="text-center text-sm text-ink-500 mt-6">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
              >
                {mode === 'login' ? 'Create account' : 'Sign in'}
              </button>
            </p>
          </div>

          <p className="text-center text-xs text-ink-400 mt-6">
            By continuing, you agree to DeployFlow's Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
