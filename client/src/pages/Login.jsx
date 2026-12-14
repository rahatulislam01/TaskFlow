import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PasswordField from '../components/common/PasswordField';
import AuthButton from '../components/common/AuthButton';
import { CalendarDays, CheckCircle2, CheckSquare2, ListTodo, Mail } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading: authLoading } = useAuth();
  const [formState, setFormState] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState({
      ...formState,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    setIsSubmitting(true);

    try {
      await login(formState);
      navigate('/dashboard');
    } catch (error) {
      // Handle specific error messages from backend
      if (error.response) {
        // Axios error with response data
        setError(error.response.data.message || 'Login failed. Please try again.');
      } else if (error.message) {
        // Network or other error
        setError(error.message || 'Login failed. Please try again.');
      } else {
        setError('Login failed. Please check your credentials and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F6F7FF] via-[#F5F3FF] to-[#EEF6FF] lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(440px,.92fr)]">
      <section className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-[#4338CA] via-[#6256D9] to-[#2563EB] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="absolute bottom-[-180px] right-[15%] h-[380px] w-[380px] rounded-full border-[70px] border-white/[0.035]" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/15 ring-1 ring-white/25 backdrop-blur-xl">
            <CheckSquare2 className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">TaskFlow</span>
        </div>
        <div className="relative z-10 max-w-[560px]">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-indigo-100">Smart task management</p>
          <h1 className="text-5xl font-bold leading-[1.06] tracking-tight xl:text-[56px]">Take Control of Your Productivity.</h1>
          <p className="mt-6 max-w-md text-base leading-7 text-indigo-100/90">Plan with clarity, stay focused, and turn every task into meaningful progress.</p>
          <div className="relative mt-10 h-[210px] max-w-[470px]">
            <div className="absolute left-0 top-8 w-[330px] rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl shadow-indigo-950/20 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold"><ListTodo className="h-4 w-4" /> Today&apos;s focus</div>
                <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-[10px] font-bold text-emerald-100">ON TRACK</span>
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-300" /><span className="text-xs text-indigo-50">Review weekly priorities</span></div>
                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5"><CalendarDays className="h-4 w-4 text-cyan-200" /><span className="text-xs text-indigo-50">Prepare tomorrow&apos;s plan</span></div>
              </div>
            </div>
          </div>
        </div>
        <p className="relative z-10 text-sm text-indigo-200/70">© 2026 TaskFlow</p>
      </section>
      <section className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="pointer-events-none absolute left-10 top-20 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl lg:hidden" />
        <div className="auth-card relative w-full max-w-[440px] rounded-[28px] border border-white/80 bg-white/75 p-6 shadow-[0_24px_80px_rgba(79,70,229,.14)] backdrop-blur-xl sm:p-8">
          <div className="mb-7 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white"><CheckSquare2 className="h-5 w-5" /></div>
            <span className="text-lg font-bold text-[#1E1B4B]">TaskFlow</span>
          </div>
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-600">TaskFlow account</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1E1B4B]">Welcome back</h2>
            <p className="mt-2 text-sm text-[#64748B]">Sign in to continue to your workspace.</p>
          </div>
          {error && <div role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#312E81]">Email address</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-400" />
                <input id="email" type="email" name="email" autoComplete="email" required className="h-12 w-full rounded-xl border border-indigo-100/80 bg-white/90 pl-10 pr-4 text-sm text-slate-900 shadow-sm shadow-indigo-100/30 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" placeholder="you@taskflow.com" value={formState.email} onChange={handleChange} />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#312E81]">Password</label>
              <PasswordField id="password" type={showPassword ? 'text' : 'password'} name="password" value={formState.password} onChange={handleChange} placeholder="Enter your password" togglePassword={handleTogglePassword} showPassword={showPassword} autoComplete="current-password" />
            </div>
            <AuthButton type="submit" disabled={authLoading || isSubmitting} loading={isSubmitting} loadingText="Signing in...">Sign in</AuthButton>
          </form>
          <p className="mt-7 text-center text-sm text-[#64748B]">New to TaskFlow?{' '}<Link to="/register" className="font-bold text-violet-600 hover:text-indigo-700">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
