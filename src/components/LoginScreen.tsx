import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, Mail, CheckCircle2, X, ShieldCheck, CalendarCheck2, HeartPulse } from 'lucide-react';
import { DoctorCLogo } from './DoctorCLogo';
import { validateEmail, validateLoginForm } from '../utils/authValidation';

interface LoginScreenProps {
  onLoginSuccess: (email: string) => void;
  onNavigateRegister: () => void;
}

export function LoginScreen({
  onLoginSuccess,
  onNavigateRegister,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState<string | undefined>();
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateLoginForm({ email, password });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    onLoginSuccess(email.trim());
  };

  const handleOpenForgot = () => {
    setResetEmail(email.trim());
    setResetError(undefined);
    setResetSent(false);
    setIsForgotOpen(true);
  };

  const handleResetSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailErr = validateEmail(resetEmail);
    if (emailErr) {
      setResetError(emailErr);
      return;
    }
    setResetError(undefined);
    setResetSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/70 via-white to-teal-50/40 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Desktop clinical context panel */}
        <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-8 pr-4">
          <DoctorCLogo size="lg" />
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Connected healthcare, simplified for every day.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-lg">
              Book trusted specialists, review lab records, follow daily medicine schedules, and monitor your wellness metrics in one calm space.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <CalendarCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Fast Appointment Booking</h2>
                <p className="text-sm text-slate-600">Reserve in-person or video consultations in a few taps.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                <HeartPulse className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Vitals & Medicine Tracking</h2>
                <p className="text-sm text-slate-600">Keep daily doses and synced health trends organized.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Clear Health Records</h2>
                <p className="text-sm text-slate-600">Access lab summaries and prescriptions anytime.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Auth Form Card */}
        <div className="lg:col-span-6 w-full max-w-md mx-auto">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left mb-7">
              <div className="lg:hidden mb-4">
                <DoctorCLogo size="lg" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Sign in to LIFELONG
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Access your appointments, records, and daily reminders.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'login-email-error' : undefined}
                    className={`w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50/50 text-slate-900 placeholder:text-slate-400 text-sm transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-200 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p id="login-email-error" role="alert" className="text-xs text-rose-600 mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleOpenForgot}
                    className="text-xs font-medium text-teal-700 hover:text-teal-800 hover:underline min-h-[32px] px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 whitespace-nowrap"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? 'login-password-error' : undefined}
                    className={`w-full min-h-[44px] pl-10 pr-12 py-2.5 rounded-xl border bg-slate-50/50 text-slate-900 placeholder:text-slate-400 text-sm transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.password
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-200 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p id="login-password-error" role="alert" className="text-xs text-rose-600 mt-1.5">
                    {errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 active:scale-[0.99] text-white font-semibold text-sm shadow-sm shadow-teal-900/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
              >
                Login
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-600">
                New to LIFELONG?{' '}
                <button
                  type="button"
                  onClick={onNavigateRegister}
                  className="font-semibold text-teal-700 hover:text-teal-800 hover:underline py-1 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 whitespace-nowrap"
                >
                  Create an account
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {isForgotOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-password-title"
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 id="forgot-password-title" className="text-lg font-bold text-slate-900">
                Reset your password
              </h3>
              <button
                type="button"
                onClick={() => setIsForgotOpen(false)}
                aria-label="Close password reset dialog"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {resetSent ? (
              <div className="space-y-4 py-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-teal-50 border border-teal-100">
                  <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">Reset instructions prepared</p>
                    <p className="mt-1">
                      If an account exists for <span className="font-medium">{resetEmail}</span>, a password reset link would be sent to that address.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsForgotOpen(false)}
                  className="w-full min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit} noValidate className="space-y-4">
                <p className="text-sm text-slate-600">
                  Enter the email address associated with your LIFELONG account to receive a password reset link.
                </p>
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (resetError) setResetError(undefined);
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(resetError)}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                      resetError
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-200 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                  />
                  {resetError && (
                    <p role="alert" className="text-xs text-rose-600 mt-1.5">
                      {resetError}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsForgotOpen(false)}
                    className="flex-1 min-h-[44px] rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
