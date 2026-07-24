'use client';

import Link from 'next/link';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(false);

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      // Automatically log user in after signup by calling login API
      const loginResponse = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (loginResponse.ok) {
        const loginData = await loginResponse.json();
        const pendingStr = localStorage.getItem('pending_proposal');
        if (pendingStr && loginData.user?.id) {
          try {
            const pending = JSON.parse(pendingStr);
            await fetch('/api/proposals', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-user-id': loginData.user.id
              },
              body: JSON.stringify(pending)
            });
            localStorage.removeItem('pending_proposal');
          } catch (e) {
            console.error('Failed to save pending proposal', e);
          }
        }
        router.push('/proposals/new');
      } else {
        router.push('/login');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-wrap page-signup">
        {/* LEFT */}
        <div className="left">
          <div>
            <Link href="/" style={{ textDecoration: 'none' }} className="logo">
              <div className="logo-icon">S</div>
              <span className="logo-name">SalesHelper</span>
              <span className="logo-badge">AI</span>
            </Link>
            <div className="left-content">
              <div className="left-tag">
                🎯 AI Sales Assistant for Agencies &amp; Freelancers
              </div>
              <h1 className="left-h1">
                Create your account and<br /><span>start winning more clients</span>
              </h1>
              <p className="left-sub">
                Respond to leads, estimate projects, ask the right questions, and
                create proposals in under 60 seconds.
              </p>
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon-wrap">⚡</div>
                  <div>
                    <div className="feature-item-title">Save Hours Every Week</div>
                    <div className="feature-item-desc">
                      Automate repetitive tasks and focus on closing deals.
                    </div>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon-wrap">📈</div>
                  <div>
                    <div className="feature-item-title">Look More Professional</div>
                    <div className="feature-item-desc">
                      Generate expert replies, estimates and proposals instantly.
                    </div>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon-wrap">🛡</div>
                  <div>
                    <div className="feature-item-title">
                      Your Data is 100% Private
                    </div>
                    <div className="feature-item-desc">
                      We never use your data to train AI models.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="left-footer">
            🛡 Trusted by 1,000+ agencies &amp; freelancers worldwide
          </div>
        </div>
        {/* RIGHT */}
        <div className="right">
          <form className="signup-form-inner" onSubmit={handleSignup}>
            <Link href="/" style={{ textDecoration: 'none' }} className="logo mobile-logo">
              <div className="logo-icon">S</div>
              <span className="logo-name">SalesHelper</span>
              <span className="logo-badge">AI</span>
            </Link>
            <div className="form-title">Create your account</div>
            <div className="form-subtitle">It only takes a few seconds.</div>

            {error && (
              <div className="error-message" style={{ color: 'red', marginBottom: '15px', fontSize: '14px', background: '#fee2e2', padding: '10px', borderRadius: '6px' }}>
                {error}
              </div>
            )}

            <button type="button" className="social-btn" >
              <span className="social-icon">
                <svg width={18} height={18} viewBox="0 0 24 24" style={{ marginRight: '8px' }}>
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </span>
              Sign up with Google
            </button>
            <div className="divider">or</div>
            
            <div className="field">
              <label>Email address</label>
              <div className="input-wrap">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label>Password</label>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  id="pwd"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  👁
                </button>
              </div>
              <div className="pwd-rules">
                <div className="pwd-rule">
                  <span className="pwd-rule-icon">○</span> 8+ characters
                </div>
              </div>
            </div>
            <div className="terms-row">
              <input type="checkbox" className="terms-checkbox" id="terms" defaultChecked />
              <label htmlFor="terms" className="terms-text">I agree to the
                <Link href="https://saleshelper.co">Terms of Service</Link> and
                <Link href="https://saleshelper.co">Privacy Policy</Link></label>
            </div>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
            <div className="signin-link">
              Already have an account? <Link href="/login/">Sign in</Link>
            </div>
            <div className="trial-box">
              <div className="trial-icon">🎁</div>
              <div>
                <div className="trial-title">Start your 7-day free trial</div>
                <div className="trial-list">
                  <div className="trial-item">
                    <span className="trial-check">✓</span> No credit card required
                  </div>
                  <div className="trial-item">
                    <span className="trial-check">✓</span> Full access to all features
                  </div>
                  <div className="trial-item">
                    <span className="trial-check">✓</span> Cancel anytime
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

