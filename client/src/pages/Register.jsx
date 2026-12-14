import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PasswordField from '../components/common/PasswordField';
import AuthButton from '../components/common/AuthButton';
import { registerSchema } from '../utils/authValidation';
import { CheckCircle2, CheckSquare2, Mail, Sparkles, UserRound } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading: authLoading } = useAuth();
  const [formState, setFormState] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = e => { const { name, value, type, checked } = e.target; setFormState({ ...formState, [name]: type === 'checkbox' ? checked : value }); };

  const handleTogglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = async e => {
    e.preventDefault(); setError('');
    if (formState.password !== formState.confirmPassword) { setError('Passwords do not match'); setIsSubmitting(false); return; }
    const validation = registerSchema.safeParse(formState);
    if (!validation.success) {
      setError(validation.error.issues.map((issue) => issue.message).join('. '));
      return;
    }
    setIsSubmitting(true);
    try {
      await register(formState);
      navigate('/dashboard');
    } catch (error) {
      if (error.response) {
        const details = error.response.data.errors?.map((item) => item.message).filter(Boolean).join('. ');
        setError(details || error.response.data.message || 'Registration failed.');
      }
      else if (error.message) { setError(error.message || 'Registration failed.'); }
      else { setError('Registration failed. Please try again.'); }
    } finally { setIsSubmitting(false); }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F6F7FF] via-[#F5F3FF] to-[#EEF6FF] lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(440px,.92fr)]">
      <section className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-[#312E81] via-[#7C3AED] to-[#2563EB] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-pink-400/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[20%] h-[420px] w-[420px] rounded-full border-[75px] border-white/[0.04]" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/15 ring-1 ring-white/25 backdrop-blur-xl"><CheckSquare2 className="h-6 w-6" /></div>
          <span className="text-xl font-bold tracking-tight">TaskFlow</span>
        </div>
        <div className="relative z-10 max-w-[560px]">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-violet-100">Your work, organized</p>
          <h1 className="text-5xl font-bold leading-[1.06] tracking-tight xl:text-[56px]">Start Your Productivity Journey.</h1>
          <p className="mt-6 max-w-md text-base leading-7 text-indigo-100/90">Create focus, build momentum, and make every productive day feel effortless.</p>
          <div className="mt-10 grid max-w-[430px] grid-cols-2 items-stretch gap-3">
            <div className="min-h-[150px] rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/20"><CheckCircle2 className="h-5 w-5 text-emerald-200" /></div>
              <p className="mt-3 text-sm font-bold">Clear priorities</p>
              <p className="mt-1 text-xs text-indigo-100/80">Know what matters next</p>
            </div>
            <div className="min-h-[150px] rounded-2xl border border-white/20 bg-white/95 p-4 text-[#1E1B4B] shadow-2xl shadow-indigo-950/20">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100"><Sparkles className="h-5 w-5 text-violet-600" /></div>
              <p className="mt-3 text-sm font-bold">Daily momentum</p>
              <p className="mt-1 text-xs text-slate-500">Small wins add up</p>
            </div>
          </div>
        </div>
        <p className="relative z-10 text-sm text-indigo-200/70">© 2026 TaskFlow</p>
      </section>
      <section className="relative flex min-h-screen items-center justify-center px-5 py-8 sm:px-8">
        <div className="pointer-events-none absolute right-8 top-14 h-40 w-40 rounded-full bg-violet-200/40 blur-3xl lg:hidden" />
        <div className="auth-card relative w-full max-w-[440px] rounded-[28px] border border-white/80 bg-white/75 p-6 shadow-[0_24px_80px_rgba(124,58,237,.14)] backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white"><CheckSquare2 className="h-5 w-5" /></div>
            <span className="text-lg font-bold text-[#1E1B4B]">TaskFlow</span>
          </div>
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-600">New workspace</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1E1B4B]">Create your account</h2>
            <p className="mt-2 text-sm text-[#64748B]">Start organizing your tasks in minutes.</p>
          </div>
          {error && <div role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">Name</label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="name" type="text" name="name" autoComplete="name" required className="h-12 w-full rounded-xl border border-indigo-100/80 bg-white/90 pl-10 pr-4 text-sm text-slate-900 shadow-sm shadow-indigo-100/30 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" placeholder="Your name" value={formState.name} onChange={handleChange} />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="email" type="email" name="email" autoComplete="email" required className="h-12 w-full rounded-xl border border-indigo-100/80 bg-white/90 pl-10 pr-4 text-sm text-slate-900 shadow-sm shadow-indigo-100/30 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" placeholder="you@taskflow.com" value={formState.email} onChange={handleChange} />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <PasswordField id="password" type={showPassword ? 'text' : 'password'} name="password" autoComplete="new-password" value={formState.password} onChange={handleChange} placeholder="Create a password" togglePassword={handleTogglePassword} showPassword={showPassword} />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-slate-700">Confirm password</label>
              <input id="confirmPassword" type="password" name="confirmPassword" required autoComplete="new-password" className="h-12 w-full rounded-xl border border-indigo-100/80 bg-white/90 px-4 text-sm text-slate-900 shadow-sm shadow-indigo-100/30 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" placeholder="Confirm your password" value={formState.confirmPassword} onChange={handleChange} />
            </div>
            <AuthButton type="submit" disabled={authLoading || isSubmitting} loading={isSubmitting} loadingText="Creating account...">Create account</AuthButton>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-800">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
