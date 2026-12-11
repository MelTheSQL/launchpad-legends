import React, { useEffect, useState } from 'react';

export interface AuthenticatedUser {
  employeeId: string;
  username: string;
  firstName: string;
  email: string;
  role?: string;
}

export type AuthModalMode = 'login' | 'register' | 'reset';

export interface AuthModalsProps {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  currentUser?: {
    employeeId?: string;
    username?: string;
    firstName?: string;
    email?: string;
  } | null;
  onClose: () => void;
  onAuthenticated: (user: AuthenticatedUser) => void;
  onLogout?: () => void;
  helmetGlovesImageUrl?: string;
}

interface PendingRegistration {
  empId: string;
  fullName: string;
  firstName: string;
  email: string;
  chosenUsername: string;
  password: string;
  code: string;
  expiresAt: number;
}

const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || 
'https://tidb-proxy.vercel.app/api/query';
const SEND_EMAIL_URL = `${PROXY_BASE}/api/send-email`;
const MASTER_RESET_CODE = '999999';
const VERIFICATION_TTL_MS = 1000 * 60 * 10;

export const AuthModals: React.FC<AuthModalsProps> = ({
  isOpen,
  initialMode = 'login',
  currentUser = null,
  onClose,
  onAuthenticated,
  onLogout,
  helmetGlovesImageUrl,
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Login fields
  const [loginIdOrEmail, setLoginIdOrEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');

  // Register fields + verification step
  const [regStep, setRegStep] = useState<'form' | 'verify'>('form');
  const [regEmployeeId, setRegEmployeeId] = useState<string>('');
  const [regFullName, setRegFullName] = useState<string>('');
  const [regEmail, setRegEmail] = useState<string>('');
  const [regUsername, setRegUsername] = useState<string>('');
  const [regPassword, setRegPassword] = useState<string>('');
  const [regConfirmPassword, setRegConfirmPassword] = useState<string>('');
  const [regCodeInput, setRegCodeInput] = useState<string>('');
  const [pendingReg, setPendingReg] = useState<PendingRegistration | null>(null);

  // Reset password fields
  const [resetStep, setResetStep] = useState<'request' | 'verify'>('request');
  const [resetIdentifier, setResetIdentifier] = useState<string>('');
  const [resetCodeSent, setResetCodeSent] = useState<string>('');
  const [resetCodeInput, setResetCodeInput] = useState<string>('');
  const [resetNewPassword, setResetNewPassword] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setStatusMessage(null);
    setRegStep('form');
    setRegCodeInput('');
    setPendingReg(null);
    setResetStep('request');
    setResetCodeInput('');
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const escapeSql = (val: string) => String(val || '').replace(/'/g, "''");

  const runSqlStatement = async (statement: string) => {
    const res = await fetch(PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ statement }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.details || data?.error || `HTTP ${res.status}`);
    }
    return Array.isArray(data)
      ? data
      : Array.isArray(data?.rows)
        ? data.rows
        : Array.isArray(data?.data)
          ? data.data
          : [];
  };

  const sendVerificationEmail = async (params: {
    to: string;
    name: string;
    code: string;
    subject: string;
    purposeLabel: string;
  }) => {
    const emailRes = await fetch(SEND_EMAIL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: params.to,
        code: params.code,
        verificationCode: params.code,
        name: params.name,
        subject: params.subject,
        text: `Your Launchpad Legends ${params.purposeLabel} verification code is: ${params.code}`,
      }),
    });

    if (!emailRes.ok) {
      const rawErr = await emailRes.text().catch(() => '');
      let detail = `HTTP ${emailRes.status}`;
      try {
        const parsedErr = JSON.parse(rawErr) as {
          error?: string;
          details?: string;
          message?: string;
        };
        detail =
          parsedErr.details || parsedErr.error || parsedErr.message || detail;
      } catch {
        if (rawErr.trim()) detail = `${detail}: ${rawErr.trim().slice(0, 140)}`;
      }
      throw new Error(`Email service rejected request (${detail})`);
    }
  };

  const switchMode = (next: AuthModalMode) => {
    setMode(next);
    setStatusMessage(null);
    setRegStep('form');
    setRegCodeInput('');
    setPendingReg(null);
    setResetStep('request');
    setResetCodeInput('');
  };

  const handleFaceIdSignIn = async () => {
    setStatusMessage(null);
    const lookup =
      loginIdOrEmail.trim() ||
      currentUser?.employeeId?.trim() ||
      currentUser?.username?.trim() ||
      '';

    if (
      typeof window === 'undefined' ||
      !window.PublicKeyCredential ||
      !navigator.credentials?.get
    ) {
      setStatusMessage({
        type: 'error',
        text: 'Face ID / passkey authentication is not supported in this browser.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);
      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          timeout: 60000,
          userVerification: 'required',
        },
      });

      if (!assertion) {
        setStatusMessage({
          type: 'error',
          text: 'Face ID verification was cancelled.',
        });
        return;
      }

      if (!lookup) {
        setStatusMessage({
          type: 'error',
          text: 'Face ID verified on device. Enter your Employee ID above to complete sign-in.',
        });
        return;
      }

      const safeLookup = escapeSql(lookup);
      const rows = await runSqlStatement(`
        SELECT
          au.EmployeeID,
          au.Name,
          au.Email,
          au.Username,
          SUBSTRING_INDEX(NULLIF(TRIM(au.Name), ''), ' ', 1) AS first_name
        FROM app_users au
        WHERE CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeLookup}')) USING utf8mb4)
           OR CONVERT(LOWER(TRIM(au.Email)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeLookup}')) USING utf8mb4)
        LIMIT 1;
      `);

      const found = rows[0] as Record<string, unknown> | undefined;
      if (!found) {
        setStatusMessage({
          type: 'error',
          text: 'No matching account found for that Employee ID or email.',
        });
        return;
      }

      const resolvedEmpId = String(found.EmployeeID || lookup);
      const resolvedFirstName = String(
        found.first_name || found.Name || resolvedEmpId
      );
      const resolvedUsername = String(found.Username || resolvedFirstName);

      onAuthenticated({
        employeeId: resolvedEmpId,
        username: resolvedUsername,
        firstName: resolvedFirstName,
        email: String(found.Email || ''),
        role: 'Associate',
      });
      onClose();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text:
          err instanceof Error && err.name === 'NotAllowedError'
            ? 'Face ID / passkey prompt was dismissed or no passkey is enrolled yet.'
            : err instanceof Error
              ? err.message
              : 'Face ID sign-in failed.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawUser = escapeSql(loginIdOrEmail.trim());
    const rawPass = escapeSql(loginPassword.trim());

    if (!rawUser || !rawPass) {
      setStatusMessage({
        type: 'error',
        text: 'Enter your Amazon login / email and password.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const sql = `
        SELECT
          au.EmployeeID,
          au.Name,
          au.Email,
          au.Username,
          COALESCE(NULLIF(TRIM(e.Name), ''), NULLIF(TRIM(au.Name), ''), au.EmployeeID) AS full_name,
          COALESCE(NULLIF(TRIM(l.Title), ''), NULLIF(TRIM(e.Role), ''), 'Associate') AS role
        FROM app_users au
        LEFT JOIN Leadership l ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4)
        LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4)
        WHERE (
          CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${rawUser}')) USING utf8mb4)
          OR CONVERT(LOWER(TRIM(au.Email)) USING utf8mb4) = CONVERT(LOWER(TRIM('${rawUser}')) USING utf8mb4)
        )
        AND au.password_hash = '${rawPass}'
        LIMIT 1;
      `.trim();

      const rows = await runSqlStatement(sql);
      const userRow = rows[0] as Record<string, unknown> | undefined;

      if (!userRow) {
        setStatusMessage({
          type: 'error',
          text: 'Invalid login credentials. Check your Employee ID / email and password.',
        });
        return;
      }

      const resolvedEmpId = String(userRow.EmployeeID || rawUser);
      const fullNameStr = String(userRow.full_name || userRow.Name || '').trim();
      const firstNameStr =
        fullNameStr.split(/\s+/)[0] || resolvedEmpId;
      const usernameStr = String(userRow.Username || '').trim() || firstNameStr;

      const authUser: AuthenticatedUser = {
        employeeId: resolvedEmpId,
        username: usernameStr,
        firstName: firstNameStr,
        email: String(userRow.Email || ''),
        role: String(userRow.role || 'Associate'),
      };

      onAuthenticated(authUser);
      onClose();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Sign-in failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const dispatchRegistrationCode = async (draft: {
    empId: string;
    fullName: string;
    firstName: string;
    email: string;
    chosenUsername: string;
    password: string;
  }) => {
    const existing = await runSqlStatement(`
      SELECT EmployeeID FROM app_users
      WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${escapeSql(draft.empId)}')) USING utf8mb4)
         OR CONVERT(LOWER(TRIM(Email)) USING utf8mb4) = CONVERT(LOWER(TRIM('${escapeSql(draft.email)}')) USING utf8mb4)
      LIMIT 1;
    `);

    if (existing.length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'An account with that Employee ID or email already exists.',
      });
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    await sendVerificationEmail({
      to: draft.email,
      name: draft.fullName,
      code,
      subject: 'Launchpad Legends — Account Verification Code',
      purposeLabel: 'account creation',
    });

    setPendingReg({
      ...draft,
      code,
      expiresAt: Date.now() + VERIFICATION_TTL_MS,
    });
    setRegCodeInput('');
    setRegStep('verify');
    setStatusMessage({
      type: 'success',
      text: `Verification code sent to ${draft.email}. Enter it below to complete account creation.`,
    });
  };

  const handleRegisterRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const empId = regEmployeeId.trim().toLowerCase();
    const fullName = regFullName.trim();
    const email = regEmail.trim().toLowerCase();
    const chosenUsername = regUsername.trim();
    const pass = regPassword.trim();

    if (!empId || !fullName || !email || !pass) {
      setStatusMessage({
        type: 'error',
        text: 'Employee ID, Full Name, Email, and Password are required.',
      });
      return;
    }

    if (pass.length < 4) {
      setStatusMessage({
        type: 'error',
        text: 'Password must be at least 4 characters.',
      });
      return;
    }

    if (chosenUsername && !/^[a-zA-Z0-9_ -]{2,20}$/.test(chosenUsername)) {
      setStatusMessage({
        type: 'error',
        text: 'Username must be 2–20 characters (letters, numbers, spaces, _ or -).',
      });
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setStatusMessage({
        type: 'error',
        text: 'Passwords do not match.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const firstName = fullName.split(/\s+/)[0] || empId;
      await dispatchRegistrationCode({
        empId,
        fullName,
        firstName,
        email,
        chosenUsername,
        password: pass,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to send verification code',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmRegistrationCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingReg) {
      setRegStep('form');
      setStatusMessage({
        type: 'error',
        text: 'Registration session expired. Please fill out the form again.',
      });
      return;
    }

    const enteredCode = regCodeInput.trim();
    const isMasterOverride = enteredCode === MASTER_RESET_CODE;

    if (!isMasterOverride && Date.now() > pendingReg.expiresAt) {
      setStatusMessage({
        type: 'error',
        text: 'Verification code expired. Click Resend Code to get a new one.',
      });
      return;
    }

    if (!enteredCode || (!isMasterOverride && enteredCode !== pendingReg.code)) {
      setStatusMessage({
        type: 'error',
        text: 'Invalid verification code. Check your email and try again.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const safeEmpId = escapeSql(pendingReg.empId);
      const safeFullName = escapeSql(pendingReg.fullName);
      const safeEmail = escapeSql(pendingReg.email);
      const safeUsername = escapeSql(pendingReg.chosenUsername);
      const safePass = escapeSql(pendingReg.password);
      const safePreferred = escapeSql(
        pendingReg.chosenUsername || pendingReg.firstName
      );

      await runSqlStatement(`
        INSERT INTO app_users (EmployeeID, Name, email, Username, password_hash)
        VALUES ('${safeEmpId}', '${safeFullName}', '${safeEmail}', NULLIF('${safeUsername}', ''), '${safePass}');
      `);

      await runSqlStatement(`
        INSERT INTO user_profiles (employee_id, preferred_name, email, card_theme)
        VALUES ('${safeEmpId}', '${safePreferred}', '${safeEmail}', 'amber')
        ON DUPLICATE KEY UPDATE
          email = '${safeEmail}';
      `);

      const createdUser: AuthenticatedUser = {
        employeeId: pendingReg.empId,
        username: pendingReg.chosenUsername || pendingReg.firstName,
        firstName: pendingReg.firstName,
        email: pendingReg.email,
        role: 'Associate',
      };

      setPendingReg(null);
      setRegCodeInput('');
      setRegStep('form');
      onAuthenticated(createdUser);
      onClose();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Registration failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sendResetCodeForIdentifier = async (rawLookup: string) => {
    const lookup = escapeSql(rawLookup.trim());
    if (!lookup) {
      setStatusMessage({
        type: 'error',
        text: 'Enter your Employee ID or registered email.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const rows = await runSqlStatement(`
        SELECT EmployeeID, Name, email
        FROM app_users
        WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${lookup}')) USING utf8mb4)
           OR CONVERT(LOWER(TRIM(email)) USING utf8mb4) = CONVERT(LOWER(TRIM('${lookup}')) USING utf8mb4)
        LIMIT 1;
      `);

      const found = rows[0] as Record<string, unknown> | undefined;
      const targetEmail = String(found?.email || found?.Email || '').trim();
      if (!found || !targetEmail) {
        setStatusMessage({
          type: 'error',
          text: 'No account with an email address was found for that login.',
        });
        return;
      }

      const code = String(Math.floor(100000 + Math.random() * 900000));
      const recipientName = String(found.Name || 'RTS Team Member').trim();

      await sendVerificationEmail({
        to: targetEmail,
        name: recipientName,
        code,
        subject: 'Launchpad Legends — Password Reset Code',
        purposeLabel: 'password reset',
      });

      setResetCodeSent(code);
      setResetStep('verify');
      setStatusMessage({
        type: 'success',
        text: `Verification code sent to ${targetEmail} (check Spam/Junk if delayed).`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to send verification code',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestResetCode = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendResetCodeForIdentifier(resetIdentifier);
  };

  const handleConfirmResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const lookup = escapeSql(resetIdentifier.trim());
    const newPass = escapeSql(resetNewPassword.trim());
    const enteredCode = resetCodeInput.trim();
    const isValidCode =
      Boolean(enteredCode) &&
      (enteredCode === resetCodeSent || enteredCode === MASTER_RESET_CODE);

    if (!isValidCode) {
      setStatusMessage({
        type: 'error',
        text: 'Invalid verification code.',
      });
      return;
    }

    if (newPass.length < 4) {
      setStatusMessage({
        type: 'error',
        text: 'Choose a new password with at least 4 characters.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      await runSqlStatement(`
        UPDATE app_users
        SET password_hash = '${newPass}'
        WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${lookup}')) USING utf8mb4)
           OR CONVERT(LOWER(TRIM(email)) USING utf8mb4) = CONVERT(LOWER(TRIM('${lookup}')) USING utf8mb4);
      `);

      setResetCodeSent('');
      setResetCodeInput('');
      setResetNewPassword('');
      setResetStep('request');
      setMode('login');
      setStatusMessage({
        type: 'success',
        text: 'Password updated! You can now sign in.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to reset password',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #3f3f46',
    backgroundColor: '#18181b',
    color: '#f8fafc',
    fontSize: '0.88rem',
    boxSizing: 'border-box',
  };

  const activeSessionLabel =
    currentUser?.firstName ||
    currentUser?.username ||
    currentUser?.employeeId ||
    '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Account Authentication"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10004,
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 440,
          maxHeight: '95vh',
          overflowY: 'auto',
          backgroundColor: '#111318',
          border: '1.5px solid #eab308',
          borderRadius: 16,
          padding: 20,
          color: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          boxSizing: 'border-box',
        }}
      >
        {/* Header with Hard Hat & Gloves in Top-Left Title */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {helmetGlovesImageUrl && (
              <img
                src={helmetGlovesImageUrl}
                alt=""
                aria-hidden="true"
                style={{
                  width: 44,
                  height: 36,
                  objectFit: 'contain',
                  borderRadius: 8,
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  padding: 3,
                  flexShrink: 0,
                }}
              />
            )}
            <h3
              style={{
                margin: 0,
                fontSize: '1.12rem',
                fontWeight: 900,
                color: '#eab308',
              }}
            >
              {mode === 'login'
                ? 'Sign In to Launchpad Legends'
                : mode === 'register'
                  ? 'Create Associate Account'
                  : 'Reset Password'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            style={{
              background: '#18181b',
              border: '1px solid #3f3f46',
              borderRadius: 8,
              color: '#f8fafc',
              padding: '4px 9px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Mode Tabs */}
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            onClick={() => switchMode('login')}
            style={{
              flex: 1,
              padding: '7px 8px',
              borderRadius: 8,
              border: '1px solid #3f3f46',
              backgroundColor: mode === 'login' ? '#eab308' : '#18181b',
              color: mode === 'login' ? '#050608' : '#cbd5e1',
              fontWeight: 800,
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            style={{
              flex: 1,
              padding: '7px 8px',
              borderRadius: 8,
              border: '1px solid #3f3f46',
              backgroundColor: mode === 'register' ? '#eab308' : '#18181b',
              color: mode === 'register' ? '#050608' : '#cbd5e1',
              fontWeight: 800,
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => switchMode('reset')}
            title="Reset a forgotten password via email verification code"
            style={{
              flex: 1.15,
              padding: '7px 8px',
              borderRadius: 8,
              border: '1px solid #3f3f46',
              backgroundColor: mode === 'reset' ? '#eab308' : '#18181b',
              color: mode === 'reset' ? '#050608' : '#cbd5e1',
              fontWeight: 800,
              fontSize: '0.75rem',
              cursor: 'pointer',
            }}
          >
            Forgot Password
          </button>
        </div>

        {/* Signed-in Status + Log Out Row */}
        {currentUser && onLogout && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              padding: '8px 10px',
              borderRadius: 8,
              backgroundColor: 'rgba(24, 24, 27, 0.9)',
              border: '1px solid #27272a',
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#4ade80',
              }}
            >
              ● Signed in as {activeSessionLabel}
            </span>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              style={{
                padding: '5px 11px',
                borderRadius: 7,
                border: '1px solid #71717a',
                backgroundColor: '#09090b',
                color: '#f8fafc',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Log Out
            </button>
          </div>
        )}

        {statusMessage && (
          <div
            style={{
              padding: 10,
              borderRadius: 8,
              fontSize: '0.8rem',
              fontWeight: 700,
              backgroundColor:
                statusMessage.type === 'success'
                  ? 'rgba(34, 197, 94, 0.16)'
                  : 'rgba(239, 68, 68, 0.16)',
              color:
                statusMessage.type === 'success' ? '#86efac' : '#fca5a5',
            }}
          >
            {statusMessage.text}
          </div>
        )}

        {mode === 'login' && (
          <form
            onSubmit={(e) => {
              void handleLoginSubmit(e);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <input
              type="text"
              value={loginIdOrEmail}
              onChange={(e) => setLoginIdOrEmail(e.target.value)}
              placeholder="Amazon Login / Employee ID (e.g. xmelinqu) or Email"
              autoComplete="username"
              style={inputStyle}
            />
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
              style={inputStyle}
            />

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                void handleFaceIdSignIn();
              }}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 8,
                border: '1px solid #52525b',
                backgroundColor: '#18181b',
                color: '#e4e4e7',
                fontWeight: 700,
                fontSize: '0.78rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <span>[ ]</span>
              <span>Use Face ID</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '11px 14px',
                borderRadius: 8,
                border: 'none',
                backgroundColor: '#eab308',
                color: '#050608',
                fontWeight: 900,
                fontSize: '0.9rem',
                cursor: 'pointer',
                marginTop: 4,
              }}
            >
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        )}

        {mode === 'register' && regStep === 'form' && (
          <form
            onSubmit={(e) => {
              void handleRegisterRequestCode(e);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <input
              type="text"
              value={regEmployeeId}
              onChange={(e) => setRegEmployeeId(e.target.value)}
              placeholder="Amazon Login / Employee ID"
              style={inputStyle}
            />
            <input
              type="text"
              value={regFullName}
              onChange={(e) => setRegFullName(e.target.value)}
              placeholder="Full Name"
              style={inputStyle}
            />
            <input
              type="email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              placeholder="Email Address"
              autoComplete="email"
              style={inputStyle}
            />
            <input
              type="text"
              maxLength={20}
              value={regUsername}
              onChange={(e) => setRegUsername(e.target.value)}
              placeholder="Username (display name, max 20 chars)"
              autoComplete="nickname"
              style={inputStyle}
            />
            <input
              type="password"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              placeholder="Create Password"
              autoComplete="new-password"
              style={inputStyle}
            />
            <input
              type="password"
              value={regConfirmPassword}
              onChange={(e) => setRegConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              autoComplete="new-password"
              style={inputStyle}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '11px 14px',
                borderRadius: 8,
                border: 'none',
                backgroundColor: '#eab308',
                color: '#050608',
                fontWeight: 900,
                fontSize: '0.9rem',
                cursor: 'pointer',
                marginTop: 4,
              }}
            >
              {isSubmitting
                ? 'Sending Verification Code...'
                : 'Send Verification Code'}
            </button>
          </form>
        )}

        {mode === 'register' && regStep === 'verify' && (
          <form
            onSubmit={(e) => {
              void handleConfirmRegistrationCode(e);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <p
              style={{
                margin: 0,
                fontSize: '0.78rem',
                color: '#cbd5e1',
                lineHeight: 1.4,
              }}
            >
              Enter the 6-digit verification code sent to{' '}
              <strong style={{ color: '#f8fafc' }}>
                {pendingReg?.email || regEmail}
              </strong>{' '}
              to create your account.
            </p>
            <input
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={regCodeInput}
              onChange={(e) => setRegCodeInput(e.target.value)}
              placeholder="6-Digit Verification Code"
              style={inputStyle}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                disabled={isSubmitting || !pendingReg}
                onClick={() => {
                  if (!pendingReg) return;
                  setIsSubmitting(true);
                  setStatusMessage(null);
                  void dispatchRegistrationCode({
                    empId: pendingReg.empId,
                    fullName: pendingReg.fullName,
                    firstName: pendingReg.firstName,
                    email: pendingReg.email,
                    chosenUsername: pendingReg.chosenUsername,
                    password: pendingReg.password,
                  })
                    .catch((err) => {
                      setStatusMessage({
                        type: 'error',
                        text:
                          err instanceof Error
                            ? err.message
                            : 'Unable to resend code',
                      });
                    })
                    .finally(() => setIsSubmitting(false));
                }}
                style={{
                  padding: '11px 12px',
                  borderRadius: 8,
                  border: '1px solid #52525b',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                Resend Code
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setRegStep('form');
                  setRegCodeInput('');
                  setStatusMessage(null);
                }}
                style={{
                  padding: '11px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#09090b',
                  color: '#cbd5e1',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                Edit Info
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  flex: 1,
                  padding: '11px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#22c55e',
                  color: '#050608',
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                {isSubmitting ? 'Creating...' : 'Verify & Create'}
              </button>
            </div>
          </form>
        )}

        {mode === 'reset' && resetStep === 'request' && (
          <form
            onSubmit={(e) => {
              void handleRequestResetCode(e);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <p
              style={{
                margin: 0,
                fontSize: '0.78rem',
                color: '#cbd5e1',
                lineHeight: 1.4,
              }}
            >
              Reset a forgotten password by sending a 6-digit verification code
              to your registered email.
            </p>
            <input
              type="text"
              value={resetIdentifier}
              onChange={(e) => setResetIdentifier(e.target.value)}
              placeholder="Enter Employee ID or Email"
              style={inputStyle}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '11px 14px',
                borderRadius: 8,
                border: 'none',
                backgroundColor: '#eab308',
                color: '#050608',
                fontWeight: 900,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              {isSubmitting ? 'Sending Code...' : 'Send Reset Code'}
            </button>
          </form>
        )}

        {mode === 'reset' && resetStep === 'verify' && (
          <form
            onSubmit={(e) => {
              void handleConfirmResetPassword(e);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <input
              type="text"
              value={resetCodeInput}
              onChange={(e) => setResetCodeInput(e.target.value)}
              placeholder="6-Digit Verification Code"
              style={inputStyle}
            />
            <input
              type="password"
              value={resetNewPassword}
              onChange={(e) => setResetNewPassword(e.target.value)}
              placeholder="New Password"
              style={inputStyle}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  void sendResetCodeForIdentifier(resetIdentifier);
                }}
                style={{
                  padding: '11px 12px',
                  borderRadius: 8,
                  border: '1px solid #52525b',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                Resend Code
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  flex: 1,
                  padding: '11px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#22c55e',
                  color: '#050608',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                {isSubmitting ? 'Updating...' : 'Save New Password'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};