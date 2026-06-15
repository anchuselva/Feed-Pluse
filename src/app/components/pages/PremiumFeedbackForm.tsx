import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Label } from '../ui/Label';
import { Select } from '../ui/Select';
import { AiAnalysis, FeedbackCategory } from '../../types';
import { apiService } from '../../services/api.service';
import { ArrowRight, BrainCircuit, CheckCircle, Gauge, Lightbulb, Loader2, Mail, Sparkles, User, Rocket, ShieldCheck, Layers, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { PublicNavbar } from '../PublicNavbar';
import { SignalSculpture } from '../SignalSculpture';

export function PremiumFeedbackForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<FeedbackCategory>('Bug');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AiAnalysis | null>(null);

  const handlePreview = async () => {
    if (!title.trim() || description.length < 20) {
      toast.error('Add a title and at least 20 characters before using AI guidance.');
      return;
    }

    setPreviewLoading(true);
    try {
      const result = await apiService.previewFeedback(title, description);
      setAnalysis(result);
      setCategory(result.category);
      toast.success('AI guidance is ready.');
    } catch (err) {
      toast.error('AI guidance is temporarily unavailable.');
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }

    if (description.length < 20) {
      toast.error('Description must be at least 20 characters');
      return;
    }

    setLoading(true);

    try {
      await apiService.createFeedback({
        title,
        description,
        category,
        submitterName: name || undefined,
        submitterEmail: email || undefined,
      });

      setSuccess(true);
      toast.success('Feedback submitted successfully! AI analysis complete.');

      setTitle('');
      setDescription('');
      setCategory('Bug');
      setName('');
      setEmail('');
      setAnalysis(null);

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      toast.error('Failed to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const characterCount = description.length;
  const isDescriptionValid = characterCount >= 20;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1d] text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(99,102,241,0.14),_transparent_18%)] pointer-events-none" />
      <div className="modern-grid absolute inset-0 pointer-events-none" />
      <div className="ambient-orb absolute -left-24 top-16 h-72 w-72 bg-cyan-400/40" />
      <div className="ambient-orb ambient-orb-delayed absolute -right-24 top-1/3 h-80 w-80 bg-violet-500/35" />
      <PublicNavbar onAdminClick={() => { window.location.hash = 'login'; }} />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="surface-lift hairline-panel space-y-8 rounded-[2rem] bg-slate-950/75 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/5 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-cyan-300/80">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Customer signal, decoded
                </p>
                <h1 className="editorial-reveal font-display mt-4 text-4xl font-semibold text-white sm:text-6xl">
                  <span>Submit </span><span>feedback </span><span>once; </span><span>AI turns it </span><span>into actionable </span><span className="text-cyan-200">signal.</span>
                </h1>
                <p className="mt-4 text-lg leading-8 text-slate-300">
                  A modern feedback workflow that transforms reports into clear priorities, summaries, and follow-up signals powered by AI.
                </p>
              </div>

              <div className="min-w-[230px] space-y-4">
                <SignalSculpture />
                <div className="rounded-[1.3rem] border border-cyan-500/15 bg-cyan-500/[0.06] p-4 text-cyan-100">
                  <div className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-cyan-200/90">
                    <ShieldCheck className="h-4 w-4" /> Protected channel
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="surface-lift rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-900/30">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                  <Rocket className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-white">Instant capture</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Let your team receive ideas, bug reports, and suggestions with no barrier to entry.
                </p>
              </div>
              <div className="surface-lift rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-900/30">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-violet-500/15 text-violet-300">
                  <Layers className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-white">Insight engine</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Feedback is automatically classified and ranked so your team can focus on the most important issues first.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Bug', value: '01', description: 'Real issues' },
                { label: 'Feature', value: '02', description: 'New ideas' },
                { label: 'Improve', value: '03', description: 'Better experiences' },
              ].map((item) => (
                <div key={item.label} className="surface-lift rounded-[1.75rem] bg-slate-900/80 p-5 text-slate-200 ring-1 ring-white/10">
                  <div className="flex items-center gap-3 text-xl">
                    <span className="font-mono text-xs text-cyan-300/70">{item.value}</span>
                    <p className="font-semibold text-white">{item.label}</p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <div className="space-y-6">
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[1.75rem] border border-emerald-500/20 bg-emerald-500/10 p-6 text-emerald-100 shadow-lg shadow-emerald-500/10"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Feedback sent successfully</p>
                    <p className="mt-1 text-sm text-slate-300">
                      Your submission is recorded and AI analysis is running in the background.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              id="feedback-form"
              className="surface-lift hairline-panel scroll-mt-28 overflow-hidden rounded-[2rem] bg-slate-950/90 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            >
              <div className="bg-gradient-to-r from-cyan-500/15 via-slate-950 to-violet-500/10 p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900/70 text-cyan-300">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/70">Feedback Form</p>
                    <h2 className="font-display mt-2 text-3xl font-semibold text-white">Share what matters</h2>
                  </div>
                </div>
                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
                  Use the form below to tell us what you need, whether it is a bug, improvement, or new feature request.
                </p>
              </div>

              <div className="px-8 pb-8 pt-6 sm:px-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-5">
                    <div className="space-y-3">
                      <Label htmlFor="title" className="text-sm font-medium text-slate-100">Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g. Button label disappears on mobile"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={120}
                        disabled={loading}
                        required
                        className="bg-slate-900/90 border-slate-800 text-slate-100 placeholder:text-slate-500"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <Label htmlFor="description" className="text-sm font-medium text-slate-100">Description</Label>
                        <span className={`text-sm ${isDescriptionValid ? 'text-emerald-400' : 'text-amber-300'}`}>
                          {characterCount} / 20 min
                        </span>
                      </div>
                      <Textarea
                        id="description"
                        placeholder="Explain the issue or idea in detail..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={loading}
                        className="min-h-[170px] bg-slate-900/90 border-slate-800 text-slate-100 placeholder:text-slate-500"
                        required
                      />
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((characterCount / 20) * 100, 100)}%` }}
                          className={`h-full ${isDescriptionValid ? 'bg-emerald-400' : 'bg-amber-300'}`}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-3">
                        <Label htmlFor="category" className="text-sm font-medium text-slate-100">Category</Label>
                        <Select
                          id="category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                          disabled={loading}
                          required
                          className="bg-slate-900/90 border-slate-800 text-slate-100"
                        >
                          <option value="Bug">🐛 Bug</option>
                          <option value="Feature Request">✨ Feature Request</option>
                          <option value="Improvement">🚀 Improvement</option>
                          <option value="Other">💬 Other</option>
                        </Select>
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="name" className="text-sm font-medium text-slate-100">Name</Label>
                        <Input
                          id="name"
                          placeholder="Optional"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          disabled={loading}
                          className="bg-slate-900/90 border-slate-800 text-slate-100 placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-sm font-medium text-slate-100">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Optional"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={loading}
                          className="bg-slate-900/90 border-slate-800 text-slate-100 placeholder:text-slate-500"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-sm font-medium text-slate-100">Status</Label>
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-400">
                          <p className="font-medium text-slate-100">No sign-in needed</p>
                          <p className="mt-1">Submit anonymously or include contact details if you'd like follow up.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="shine-button w-full rounded-3xl border-cyan-400/30 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/20"
                      size="lg"
                      disabled={previewLoading || loading || !title.trim() || !isDescriptionValid}
                      onClick={handlePreview}
                    >
                      {previewLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <BrainCircuit className="mr-2 h-5 w-5" />}
                      {previewLoading ? 'Analyzing with Python AI...' : 'Get AI guidance before submitting'}
                    </Button>

                    {analysis && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        id="ai-coach"
                        className="scroll-mt-28 space-y-5 rounded-[1.75rem] border border-cyan-400/20 bg-cyan-400/5 p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <BrainCircuit className="h-5 w-5 text-cyan-300" />
                            <div>
                              <p className="font-semibold text-white">AI feedback coach</p>
                              <p className="text-xs text-slate-400">{analysis.engine || 'FeedPulse AI'} analysis</p>
                            </div>
                          </div>
                          <div className="flex gap-2 text-xs font-medium">
                            <span className="rounded-full bg-violet-400/10 px-3 py-1 text-violet-200">{analysis.sentiment}</span>
                            <span className="rounded-full bg-amber-400/10 px-3 py-1 text-amber-200">Priority {analysis.priority_score}/10</span>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-slate-900/70 p-4">
                          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                            <Gauge className="h-4 w-4 text-cyan-300" /> AI summary
                          </div>
                          <p className="text-sm leading-6 text-slate-300">{analysis.summary}</p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {analysis.tags.map((tag) => (
                            <span key={tag} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">#{tag}</span>
                          ))}
                        </div>

                        {analysis.suggestions && analysis.suggestions.length > 0 && (
                          <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                              <Lightbulb className="h-4 w-4 text-amber-300" /> Make your feedback more actionable
                            </div>
                            <ul className="space-y-2 text-sm text-slate-300">
                              {analysis.suggestions.map((suggestion) => (
                                <li key={suggestion} className="rounded-2xl bg-slate-900/70 px-4 py-3">{suggestion}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    )}

                    <Button
                      type="submit"
                      className="shine-button w-full rounded-3xl bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/30"
                      size="lg"
                      disabled={loading || !title.trim() || !isDescriptionValid}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Sending feedback...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          Submit feedback
                        </>
                      )}
                    </Button>

                    <div className="grid gap-3 sm:grid-cols-3 text-sm text-slate-400">
                      <div className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                        <Mail className="h-4 w-4 text-cyan-300" />
                        <span>Optional email</span>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                        <User className="h-4 w-4 text-violet-300" />
                        <span>Optional name</span>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                        <ArrowRight className="h-4 w-4 text-emerald-300" />
                        <span>Rate limited 5/hr</span>
                      </div>
                    </div>

                    <div className="mt-4 text-center text-sm text-slate-300">
                      <button
                        type="button"
                        onClick={() => {
                          window.location.hash = 'login';
                        }}
                        className="font-medium text-cyan-300 hover:text-cyan-200 underline"
                      >
                        Admin login
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
        <footer className="mt-10 flex flex-col gap-4 rounded-[1.6rem] border border-white/10 bg-slate-950/55 px-5 py-4 text-xs text-slate-500 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            FeedPulse signal network is operational
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
            <span>Private by design</span>
            <span>AI-assisted</span>
            <span>Human-reviewed</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
