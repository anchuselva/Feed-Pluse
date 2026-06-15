import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { apiService } from '../../services/api.service';
import { Lock, Loader2, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { BrandMark } from '../BrandMark';

interface PremiumLoginProps {
  onLoginSuccess: () => void;
}

export function PremiumLogin({ onLoginSuccess }: PremiumLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await apiService.login({ email, password });
      toast.success('Welcome back! Redirecting to dashboard...');
      setTimeout(onLoginSuccess, 500);
    } catch (err) {
      toast.error('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1d] text-slate-100">
      <div className="modern-grid absolute inset-0 pointer-events-none" />
      <div className="ambient-orb absolute -left-20 top-10 h-80 w-80 bg-cyan-400/35" />
      <div className="ambient-orb ambient-orb-delayed absolute -right-24 bottom-10 h-96 w-96 bg-violet-500/30" />
      <button type="button" onClick={() => { window.location.hash = ''; }} className="absolute left-5 top-5 z-20 rounded-[1.35rem] border border-white/10 bg-slate-950/65 p-3 shadow-xl shadow-black/20 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-cyan-300/25">
        <BrandMark />
      </button>
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="surface-lift hairline-panel mb-7 rounded-[2rem] bg-slate-950/75 px-6 py-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200 shadow-lg shadow-cyan-500/10">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Admin Access</p>
                <h1 className="font-display mt-3 text-4xl font-semibold text-white">Sign in to FeedPulse</h1>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Restrict access to product feedback management and AI review tools.
            </p>
          </motion.div>

          {/* Glassmorphism Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="surface-lift hairline-panel rounded-[2rem] bg-slate-950/85 px-8 py-8 shadow-2xl shadow-black/20 backdrop-blur-2xl"
          >
            <div className="mb-6">
              <h2 className="font-display mb-1 text-2xl font-semibold text-white">
                Sign In
              </h2>
              <p className="text-sm text-slate-400">
                Enter your credentials to access the admin dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-2"
              >
                <Label htmlFor="email" className="text-slate-200">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@feedpulse.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                  className="border-white/10 bg-white/5 text-white placeholder:text-slate-600"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-2"
              >
                <Label htmlFor="password" className="text-slate-200">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                  className="border-white/10 bg-white/5 text-white placeholder:text-slate-600"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button
                  type="submit"
                  className="shine-button w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Sign In
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </motion.div>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 rounded-2xl border border-violet-300/15 bg-gradient-to-br from-cyan-300/[0.06] to-violet-400/[0.08] p-5 backdrop-blur-sm"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-white">
                    Demo Credentials
                  </p>
                  <p className="text-xs text-slate-400">
                    Use these credentials to access the dashboard
                  </p>
                </div>
              </div>
              <div className="space-y-1.5 pl-11">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Email:</span>
                  <code className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs text-cyan-300">
                    admin@feedpulse.com
                  </code>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Password:</span>
                  <code className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs text-cyan-300">
                    admin123
                  </code>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-center"
          >
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '';
              }}
              className="text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Back to public feedback
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
