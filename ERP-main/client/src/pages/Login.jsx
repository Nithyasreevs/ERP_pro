// Authenticates the Owner against the backend while preserving the existing login design.
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCheck, FaEye, FaEyeSlash, FaHome } from 'react-icons/fa';
import campusBg from '../../Images/OSCAR Institute Building Under Blue Skies.png';
import { ACTIVE_BRAND } from '../config/brand';
import { useAuth } from '../context/AuthContext.jsx';
import './Login.css';

const ROLE_CONFIG = [
  {
    value: 'owner',
    label: 'Owner',
    path: '/owner',
    subtitle: 'Enter your Username and Password to access the owner panel.',
  },
  {
    value: 'marketing',
    label: 'Marketing',
    path: '/marketing/overview',
    subtitle: 'Enter your Employee ID and Password to access the marketing dashboard.',
  },
  {
    value: 'branch-head',
    label: 'Branch Head',
    path: '/branch-head',
    subtitle: 'Enter your Employee ID and Password to access the branch head panel.',
  },
  {
    value: 'admin-office',
    label: 'Admin Office',
    path: '/admin-office',
    subtitle: 'Enter your Employee ID and Password to access the admin office panel.',
  },
  {
    value: 'accountant',
    label: 'Accountant',
    path: '/accountant',
    subtitle: 'Enter your Employee ID and Password to access the accountant panel.',
  },
  {
    value: 'staff',
    label: 'Teaching Staff',
    path: '/staff',
    subtitle: 'Enter your Employee ID and Password to access the teaching staff panel.',
  },
  {
    value: 'student',
    label: 'Student',
    path: '/student',
    subtitle: 'Enter your RegNo and DOB to access the student panel.',
  },
];

const DEMO_CREDENTIALS = {
  owner: { identifier: 'owner@arrow.local', secret: 'Demo@123' },
  marketing: { identifier: 'MKT001', secret: 'Demo@123' },
  'branch-head': { identifier: 'HEAD001', secret: 'Demo@123' },
  'admin-office': { identifier: 'ADMIN001', secret: 'Demo@123' },
  accountant: { identifier: 'ACC001', secret: 'Demo@123' },
  staff: { identifier: 'TEACHER001', secret: 'Demo@123' },
  student: { identifier: 'ARROW2026001', secret: '01-01-2005' },
};

export default function Login() {
  const navigate = useNavigate();
  const { login, login2fa } = useAuth();
  const timerRef = useRef(null);

  const [role, setRole] = useState('student');
  const [identifier, setIdentifier] = useState('');
  const [secret, setSecret] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const [twoFactorToken, setTwoFactorToken] = useState('');
  const [forgotNotice, setForgotNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/images/logo.png');

  const activeRole = ROLE_CONFIG.find((item) => item.value === role) || ROLE_CONFIG[5];
  const isStudent = role === 'student';

  const identifierLabel = isStudent ? 'Register Number' : 'Username / Employee ID';
  const secretLabel = isStudent ? 'Date of Birth' : 'Password';
  const secretPlaceholder = isStudent ? 'Date of Birth (DD-MM-YYYY)' : 'Password';

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setIdentifier('');
    setSecret('');
    setShowSecret(false);
    setErrors({});
    setLoginError('');
    setTwoFactorToken('');
    setForgotNotice('');
  };

  const fillDemoCredentials = () => {
    const credentials = DEMO_CREDENTIALS[role];
    setIdentifier(credentials.identifier);
    setSecret(credentials.secret);
    setErrors({});
    setLoginError('');
    setIsVerified(true);
  };

  const handleIdentifierChange = (e) => {
    setIdentifier(e.target.value);
    if (errors.identifier) {
      setErrors((prev) => ({ ...prev, identifier: '' }));
    }
    if (loginError) setLoginError('');
  };

  const handleSecretChange = (e) => {
    setSecret(e.target.value);
    if (errors.secret) {
      setErrors((prev) => ({ ...prev, secret: '' }));
    }
    if (loginError) setLoginError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setForgotNotice('');

    const nextErrors = {};
    if (!identifier.trim()) {
      nextErrors.identifier = `${identifierLabel} is required.`;
    }
    if (!secret.trim()) {
      nextErrors.secret = `${secretLabel} is required.`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!isVerified) {
      return;
    }

    setErrors({});
    setIsLoading(true);
    try {
      if (role !== 'owner') {
        const demo = DEMO_CREDENTIALS[role];
        if (identifier.trim().toLowerCase() !== demo.identifier.toLowerCase() || secret !== demo.secret) throw new Error('Invalid demo credentials for the selected role.');
        navigate(activeRole.path);
        return;
      }
      if (twoFactorToken) {
        await login2fa(twoFactorToken, secret.trim());
        navigate('/owner/overview');
        return;
      }
      const session = await login(identifier.trim(), secret);
      if (session.requires2FA) {
        setTwoFactorToken(session.tempToken);
        setSecret('');
        setLoginError('Enter the 6-digit code from your authenticator app.');
        return;
      }
      navigate('/owner/overview');
    } catch (err) {
      setLoginError(err?.message || 'Login failed. Please check your credentials and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div
        className="login-bg-photo"
        style={{ backgroundImage: `url("${campusBg}")` }}
        aria-hidden="true"
      />
      <Link to="/" className="login-home-btn">
        <FaHome aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
      <div className="login-wrapper">
        <section className="login-card" aria-labelledby="login-role-heading">
          <div className="login-logo-wrap">
            <img
              src={logoSrc}
              alt={`${ACTIVE_BRAND.name} Logo`}
              className="login-logo"
              onError={() => {
                if (logoSrc !== ACTIVE_BRAND.logo) {
                  setLogoSrc(ACTIVE_BRAND.logo);
                }
              }}
            />
          </div>

          <p id="login-role-heading" className="login-subtitle">
            {activeRole.subtitle}
          </p>

          {loginError ? (
            <div className="login-alert-error" role="alert">
              {loginError}
            </div>
          ) : null}

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="login-field-group">
              <label htmlFor="login-role" className="login-sr-only">
                Select Role
              </label>
              <select
                id="login-role"
                value={role}
                onChange={handleRoleChange}
                className="login-select"
                disabled={isLoading}
              >
                {ROLE_CONFIG.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="login-field-group">
              <label htmlFor="login-identifier" className="login-sr-only">
                {identifierLabel}
              </label>
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={handleIdentifierChange}
                placeholder={identifierLabel}
                autoComplete="username"
                disabled={isLoading}
                className={`login-input ${errors.identifier ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.identifier)}
              />
              {errors.identifier ? (
                <p className="login-field-error" role="alert">
                  {errors.identifier}
                </p>
              ) : null}
            </div>

            <div className="login-field-group">
              <label htmlFor="login-secret" className="login-sr-only">
                {twoFactorToken ? '6-digit authenticator code' : secretLabel}
              </label>
              <div className="login-password-wrap">
                <input
                  id="login-secret"
                  type={showSecret ? 'text' : 'password'}
                  value={secret}
                  onChange={handleSecretChange}
                  placeholder={twoFactorToken ? '6-digit authenticator code' : secretPlaceholder}
                  autoComplete="current-password"
                  disabled={isLoading}
                  className={`login-input login-input-password ${errors.secret ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.secret)}
                />
                <button
                  type="button"
                  onClick={() => setShowSecret((prev) => !prev)}
                  aria-label={showSecret ? `Hide ${secretLabel}` : `Show ${secretLabel}`}
                  className="login-eye-btn"
                  disabled={isLoading}
                >
                  {showSecret ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                </button>
              </div>
              {errors.secret ? (
                <p className="login-field-error" role="alert">
                  {errors.secret}
                </p>
              ) : null}
            </div>

            <div className="login-demo-box">
              <div>
                <strong>Demo login</strong>
                <span>{DEMO_CREDENTIALS[role].identifier} · {DEMO_CREDENTIALS[role].secret}</span>
              </div>
              <button type="button" onClick={fillDemoCredentials} disabled={isLoading}>
                Use demo login
              </button>
            </div>

            <div className="login-captcha-box">
              <label className="login-captcha-label">
                <input
                  type="checkbox"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  disabled={isLoading}
                  className="login-captcha-native"
                />
                <span
                  className={`login-captcha-check ${isVerified ? 'is-checked' : ''}`}
                  aria-hidden="true"
                >
                  {isVerified ? <FaCheck /> : null}
                </span>
                <span className="login-captcha-text">I&apos;m not a robot</span>
              </label>
              <span className="login-captcha-badge" aria-hidden="true">
                Verify
              </span>
            </div>

            <button
              type="submit"
              disabled={!isVerified || isLoading}
              className="login-submit-btn"
            >
              {isLoading ? (
                <>
                  <span className="login-spinner" aria-hidden="true" />
                  <span>LOGGING IN...</span>
                </>
              ) : (
                'LOG IN'
              )}
            </button>
          </form>
        </section>

        <div className="login-footer-link-wrap">
          <a
            href="#forgot-password"
            onClick={(e) => {
              e.preventDefault();
              setForgotNotice(
                'Please contact your branch admin office or IT helpdesk to reset your password.',
              );
            }}
            className="login-forgot-link"
          >
            Forgot your password?
          </a>
          {forgotNotice ? <p className="login-forgot-notice">{forgotNotice}</p> : null}
        </div>
      </div>
    </main>
  );
}
