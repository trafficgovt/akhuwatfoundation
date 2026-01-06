import { useState, useEffect } from 'react';
import { Lock, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export default function AdminLogin({ onLoginSuccess, onBack }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('admin_login_attempts');
    const storedLockout = localStorage.getItem('admin_lockout');

    if (stored) {
      setFailedAttempts(parseInt(stored));
    }

    if (storedLockout) {
      const lockoutEnd = parseInt(storedLockout);
      if (lockoutEnd > Date.now()) {
        setLockoutTime(lockoutEnd);
      } else {
        localStorage.removeItem('admin_lockout');
        localStorage.removeItem('admin_login_attempts');
        setFailedAttempts(0);
      }
    }
  }, []);

  useEffect(() => {
    if (lockoutTime) {
      const timer = setInterval(() => {
        const remaining = Math.ceil((lockoutTime - Date.now()) / 1000);
        if (remaining <= 0) {
          setLockoutTime(null);
          setCountdown(0);
          setFailedAttempts(0);
          localStorage.removeItem('admin_lockout');
          localStorage.removeItem('admin_login_attempts');
          clearInterval(timer);
        } else {
          setCountdown(remaining);
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [lockoutTime]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (lockoutTime && lockoutTime > Date.now()) {
      setError('Too many failed attempts. Please wait.');
      return;
    }

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    setLoading(true);

    try {
      const { data, error: queryError } = await supabase
        .from('admin_users')
        .select('*')
        .eq('username', username)
        .maybeSingle();

      if (queryError) throw queryError;

      if (!data || data.password !== password) {
        const newFailedAttempts = failedAttempts + 1;
        setFailedAttempts(newFailedAttempts);
        localStorage.setItem('admin_login_attempts', newFailedAttempts.toString());

        if (newFailedAttempts >= 5) {
          const lockout = Date.now() + 60000;
          setLockoutTime(lockout);
          localStorage.setItem('admin_lockout', lockout.toString());
          setError('Too many failed attempts. Account locked for 60 seconds.');
        } else {
          setError(`Invalid credentials. ${5 - newFailedAttempts} attempts remaining.`);
        }
        return;
      }

      localStorage.removeItem('admin_login_attempts');
      localStorage.removeItem('admin_lockout');
      localStorage.setItem('admin_authenticated', 'true');
      localStorage.setItem('admin_username', username);
      setFailedAttempts(0);
      onLoginSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Staff Login</h2>
            <p className="text-gray-600 text-sm mt-2">Akhuwat Foundation Admin Panel</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {lockoutTime && countdown > 0 && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
              <p className="text-sm text-yellow-800 font-semibold mb-2">Account Locked</p>
              <p className="text-2xl font-bold text-yellow-700">{countdown}s</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={lockoutTime !== null && lockoutTime > Date.now()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={lockoutTime !== null && lockoutTime > Date.now()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              disabled={loading || (lockoutTime !== null && lockoutTime > Date.now())}
              className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>

            <button
              type="button"
              onClick={onBack}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Back to Home
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Default credentials: adminloan / admin123
            </p>
            <p className="text-xs text-gray-500 text-center mt-1">
              Failed attempts: {failedAttempts}/5
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
