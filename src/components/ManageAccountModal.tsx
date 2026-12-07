import { useState } from 'react';
import type { LangCode } from '../types/app';

export interface AccountUser {
  employeeId?: string;
  firstName?: string;
  username?: string;
  email?: string;
  photoUrl?: string;
}

interface ManageAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  user: AccountUser | null;
  proxyUrl?: string;
  onUpdateUser: (patch: Partial<AccountUser>) => void;
  onAccountDeleted: () => void;
  onOpenProfileEditor: () => void;
  onOpenForgotPassword: () => void;
  onShowToast: (type: 'success' | 'warning' | 'error', text: string) => void;
}

export function ManageAccountModal({
  isOpen,
  onClose,
  user,
  proxyUrl = 'https://tidb-proxy.vercel.app/api/query',
  onUpdateUser,
  onAccountDeleted,
  onOpenProfileEditor,
  onOpenForgotPassword,
  onShowToast,
}: ManageAccountModalProps) {
  const [activeSubModal, setActiveSubModal] = useState<
    'username' | 'password' | 'email' | 'delete' | null
  >(null);

  // Username modal state
  const [newUsernameInput, setNewUsernameInput] = useState('');
  const [isSavingUsername, setIsSavingUsername] = useState(false);

  // Password modal state
  const [oldPasswordInput, setOldPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmNewPasswordInput, setConfirmNewPasswordInput] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  // Email modal state
  const [emailCurrentPasswordInput, setEmailCurrentPasswordInput] = useState('');
  const [newEmailInput, setNewEmailInput] = useState('');
  const [confirmNewEmailInput, setConfirmNewEmailInput] = useState('');
  const [isSavingEmail, setIsSavingEmail] = useState(false);

  // Delete confirmation state
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  if (!isOpen) return null;

  const empIdRaw = (user?.employeeId || '').trim();
  const greetingName =
    (user?.firstName || user?.username || user?.employeeId || 'Associate')
      .trim()
      .split(/\s+/)[0];

  const executeStatement = async (sql: string) => {
    const res = await fetch(proxyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ statement: sql }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.details || data?.error || `HTTP ${res.status}`);
    }
    return data;
  };

  const extractAffectedRows = (res: unknown): number => {
    const payload =
      res && typeof res === 'object' ? (res as Record<string, unknown>) : {};
    const innerData =
      payload.data && typeof payload.data === 'object'
        ? (payload.data as Record<string, unknown>)
        : {};
    const innerResult =
      payload.result && typeof payload.result === 'object'
        ? (payload.result as Record<string, unknown>)
        : {};

    return Number(
      payload.affectedRows ??
        payload.rowsAffected ??
        innerResult.affectedRows ??
        innerData.affectedRows ??
        0
    );
  };

  // updateUsername
  const handleSaveUsername = async () => {
    if (!empIdRaw) {
      onShowToast('warning', 'Please log in first.');
      return;
    }

    const trimmed = newUsernameInput.trim();
    if (trimmed && !/^[a-zA-Z0-9_ -]{2,20}$/.test(trimmed)) {
      onShowToast('warning', '2-20 characters max (no special characters)');
      return;
    }

    setIsSavingUsername(true);
    try {
      const safeUsername = trimmed.replace(/'/g, "''");
      const safeEmpId = empIdRaw.replace(/'/g, "''");
      const sql = `UPDATE app_users SET Username = NULLIF('${safeUsername}', '') WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeEmpId}'));`;
      await executeStatement(sql);

      const resolvedUsername = trimmed || user?.firstName || empIdRaw;
      onUpdateUser({ username: resolvedUsername });
      setNewUsernameInput('');
      setActiveSubModal(null);
      onShowToast(
        'success',
        trimmed
          ? `Username updated to ${trimmed}!`
          : 'Username cleared (defaulting to First Name).'
      );
    } catch (err) {
      console.error('Username update error:', err);
      onShowToast('error', 'Unable to update username right now.');
    } finally {
      setIsSavingUsername(false);
    }
  };

  // handlePasswordChange
  const handlePasswordChange = async () => {
    const oldPass = oldPasswordInput.trim();
    const pass1 = newPasswordInput.trim();
    const pass2 = confirmNewPasswordInput.trim();

    if (!oldPass) {
      onShowToast('warning', 'Please enter your current password.');
      return;
    }

    if (!pass1 || pass1.length < 4) {
      onShowToast('error', 'New password must be at least 4 characters.');
      return;
    }

    if (pass1 !== pass2) {
      onShowToast('error', 'New passwords do not match!');
      return;
    }

    if (!empIdRaw) {
      onShowToast('warning', 'Please log in first.');
      return;
    }

    setIsSavingPassword(true);
    try {
      const safeEmpId = empIdRaw.replace(/'/g, "''");
      const safeOld = oldPass.replace(/'/g, "''");
      const safeNew = pass1.replace(/'/g, "''");

      const sql = `
        UPDATE app_users
        SET password_hash = '${safeNew}'
        WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeEmpId}'))
          AND password_hash = '${safeOld}';
      `;
      const res = await executeStatement(sql);
      const affected = extractAffectedRows(res);

      if (affected === 0) {
        onShowToast(
          'error',
          'Current password is incorrect. Password was not changed.'
        );
        return;
      }

      setOldPasswordInput('');
      setNewPasswordInput('');
      setConfirmNewPasswordInput('');
      setActiveSubModal(null);
      onShowToast('success', 'Password updated successfully!');
    } catch (err) {
      console.error('Password update error:', err);
      onShowToast('error', 'Unable to update password right now.');
    } finally {
      setIsSavingPassword(false);
    }
  };

  // updateEmail
  const handleSaveEmail = async () => {
    const currentPass = emailCurrentPasswordInput.trim();
    const newEmail = newEmailInput.trim().toLowerCase();
    const confirmEmail = confirmNewEmailInput.trim().toLowerCase();

    if (!currentPass) {
      onShowToast('warning', 'Please enter your current password.');
      return;
    }

    if (newEmail !== confirmEmail) {
      onShowToast('error', 'New email addresses do not match!');
      return;
    }

    if (!newEmail.includes('@') || !newEmail.includes('.')) {
      onShowToast('error', 'Please enter a valid email address.');
      return;
    }

    if (!empIdRaw) {
      onShowToast('warning', 'Please log in first.');
      return;
    }

    setIsSavingEmail(true);
    try {
      const safePass = currentPass.replace(/'/g, "''");
      const safeEmail = newEmail.replace(/'/g, "''");
      const safeEmpId = empIdRaw.replace(/'/g, "''");

      const sql = `
        UPDATE app_users
        SET email = '${safeEmail}'
        WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeEmpId}'))
          AND password_hash = '${safePass}';
      `;
      const res = await executeStatement(sql);
      const affected = extractAffectedRows(res);

      if (affected === 0) {
        onShowToast(
          'error',
          'Current password is incorrect. Email was not changed.'
        );
        return;
      }

      onUpdateUser({ email: newEmail });
      setEmailCurrentPasswordInput('');
      setNewEmailInput('');
      setConfirmNewEmailInput('');
      setActiveSubModal(null);
      onShowToast('success', 'Email updated successfully!');
    } catch (err) {
      console.error('Email update error:', err);
      onShowToast('error', 'Unable to update email right now.');
    } finally {
      setIsSavingEmail(false);
    }
  };

  // deleteAccount
  const handleDeleteAccount = async () => {
    if (!empIdRaw) return;
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') {
      onShowToast('warning', 'Type DELETE to confirm account removal.');
      return;
    }

    setIsDeletingAccount(true);
    try {
      const safeEmpId = empIdRaw.replace(/'/g, "''");
      const sql = `DELETE FROM app_users WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeEmpId}'));`;
      await executeStatement(sql);
      setActiveSubModal(null);
      onClose();
      onAccountDeleted();
      onShowToast('success', 'Your account has been deleted.');
    } catch (err) {
      console.error('Delete account error:', err);
      onShowToast('error', 'Unable to delete account right now.');
    } finally {
      setIsDeletingAccount(false);
    }
  };

  return (
    <>
      {/* Main Manage Account Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Manage Account"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10000,
          backgroundColor: 'rgba(0, 0, 0, 0.86)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 420,
            backgroundColor: '#050608',
            border: '1px solid #334155',
            borderRadius: 12,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxSizing: 'border-box',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: '1.18rem',
                fontWeight: 800,
                color: '#f8fafc',
              }}
            >
              Manage Account
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Manage Account"
              style={{
                background: 'none',
                border: 'none',
                color: '#f8fafc',
                fontSize: '1.2rem',
                cursor: 'pointer',
                padding: 4,
              }}
            >
              ✕
            </button>
          </div>

          {/* Right-aligned Green Status Indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 8,
              fontSize: '0.88rem',
              fontWeight: 800,
              color: '#22c55e',
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                boxShadow: '0 0 8px #22c55e',
                display: 'inline-block',
              }}
            />
            <span>Welcome, {greetingName}</span>
          </div>

          {/* Yellow Action Buttons */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenProfileEditor();
            }}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#eab308',
              color: '#050608',
              fontWeight: 900,
              fontSize: '0.9rem',
              letterSpacing: '0.03em',
              cursor: 'pointer',
            }}
          >
            UPDATE PROFILE
          </button>

          <button
            type="button"
            onClick={() => {
              setNewUsernameInput(user?.username || '');
              setActiveSubModal('username');
            }}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#eab308',
              color: '#050608',
              fontWeight: 900,
              fontSize: '0.9rem',
              letterSpacing: '0.03em',
              cursor: 'pointer',
            }}
          >
            UPDATE USERNAME
          </button>

          <button
            type="button"
            onClick={() => {
              setOldPasswordInput('');
              setNewPasswordInput('');
              setConfirmNewPasswordInput('');
              setActiveSubModal('password');
            }}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#eab308',
              color: '#050608',
              fontWeight: 900,
              fontSize: '0.9rem',
              letterSpacing: '0.03em',
              cursor: 'pointer',
            }}
          >
            UPDATE PASSWORD
          </button>

          <button
            type="button"
            onClick={() => {
              setEmailCurrentPasswordInput('');
              setNewEmailInput(user?.email || '');
              setConfirmNewEmailInput('');
              setActiveSubModal('email');
            }}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#eab308',
              color: '#050608',
              fontWeight: 900,
              fontSize: '0.9rem',
              letterSpacing: '0.03em',
              cursor: 'pointer',
            }}
          >
            UPDATE EMAIL
          </button>

          {/* Red Delete Account Button */}
          <button
            type="button"
            onClick={() => {
              setDeleteConfirmText('');
              setActiveSubModal('delete');
            }}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: '1px solid #f87171',
              backgroundColor: '#dc2626',
              color: '#050608',
              fontWeight: 900,
              fontSize: '0.9rem',
              letterSpacing: '0.03em',
              cursor: 'pointer',
              marginTop: 6,
            }}
          >
            DELETE ACCOUNT
          </button>
        </div>
      </div>

      {/* modalUsername */}
      {activeSubModal === 'username' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Update Username"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSubModal(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10005,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 420,
              backgroundColor: '#050608',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <label
                htmlFor="input-new-username"
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                }}
              >
                New Username
              </label>

              <button
                type="button"
                title="Back to Manage Account"
                onClick={() => setActiveSubModal(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#cbd5e1',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  padding: '2px 6px',
                }}
              >
                ↩
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="input-new-username"
                type="text"
                maxLength={20}
                value={newUsernameInput}
                onChange={(e) => setNewUsernameInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSaveUsername();
                  }
                }}
                placeholder="Enter a new display name..."
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1.5px solid #eab308',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />

              <button
                type="button"
                disabled={isSavingUsername}
                onClick={handleSaveUsername}
                style={{
                  padding: '10px 18px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {isSavingUsername ? '...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* modalPassword */}
      {activeSubModal === 'password' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Update Password"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSubModal(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10005,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 420,
              backgroundColor: '#050608',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                title="Back to Manage Account"
                onClick={() => setActiveSubModal(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#cbd5e1',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  padding: '2px 6px',
                }}
              >
                ↩
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="input-old-password"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                }}
              >
                Current Password
              </label>
              <input
                id="input-old-password"
                type="password"
                value={oldPasswordInput}
                onChange={(e) => setOldPasswordInput(e.target.value)}
                placeholder="Enter your current password"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1.5px solid #eab308',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => {
                  setActiveSubModal(null);
                  onClose();
                  onOpenForgotPassword();
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f8fafc',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  padding: '2px 0',
                }}
              >
                Use Email Instead
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="input-new-password"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                }}
              >
                Choose a New Password
              </label>
              <input
                id="input-new-password"
                type="password"
                value={newPasswordInput}
                onChange={(e) => setNewPasswordInput(e.target.value)}
                placeholder="Choose a New Password"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1.5px solid #eab308',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="input-confirm-new-password"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                }}
              >
                Confirm New Password
              </label>
              <input
                id="input-confirm-new-password"
                type="password"
                value={confirmNewPasswordInput}
                onChange={(e) => setConfirmNewPasswordInput(e.target.value)}
                placeholder="Re-Enter New Password"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1.5px solid #eab308',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <button
              type="button"
              disabled={isSavingPassword}
              onClick={handlePasswordChange}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 8,
                border: 'none',
                backgroundColor: '#eab308',
                color: '#050608',
                fontWeight: 900,
                fontSize: '0.9rem',
                cursor: 'pointer',
                marginTop: 6,
              }}
            >
              {isSavingPassword ? 'Changing Password...' : 'Change Password'}
            </button>
          </div>
        </div>
      )}

      {/* modalEmail */}
      {activeSubModal === 'email' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Update Email"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSubModal(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10005,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 420,
              backgroundColor: '#050608',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                title="Back to Manage Account"
                onClick={() => setActiveSubModal(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#cbd5e1',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  padding: '2px 6px',
                }}
              >
                ↩
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="input-email-current-password"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                }}
              >
                Current Password
              </label>
              <input
                id="input-email-current-password"
                type="password"
                value={emailCurrentPasswordInput}
                onChange={(e) => setEmailCurrentPasswordInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="input-new-email"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                }}
              >
                New Email
              </label>
              <input
                id="input-new-email"
                type="email"
                value={newEmailInput}
                onChange={(e) => setNewEmailInput(e.target.value)}
                placeholder="e.g. associate@example.com"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="input-confirm-new-email"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                }}
              >
                Re-Enter New Email
              </label>
              <input
                id="input-confirm-new-email"
                type="email"
                value={confirmNewEmailInput}
                onChange={(e) => setConfirmNewEmailInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#d1d5db',
                  color: '#090b10',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <button
              type="button"
              disabled={isSavingEmail}
              onClick={handleSaveEmail}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 8,
                border: 'none',
                backgroundColor: '#eab308',
                color: '#050608',
                fontWeight: 900,
                fontSize: '0.9rem',
                cursor: 'pointer',
                marginTop: 6,
              }}
            >
              {isSavingEmail ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {activeSubModal === 'delete' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Account Deletion"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSubModal(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10005,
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
              maxWidth: 400,
              backgroundColor: '#050608',
              border: '1px solid #f87171',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <h3 style={{ margin: 0, color: '#f87171', fontSize: '1rem' }}>
              Delete Account Permanently?
            </h3>
            <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.82rem' }}>
              Type <strong>DELETE</strong> below to remove your login credentials
              from <code>app_users</code>.
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE"
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 8,
                border: '1px solid #f87171',
                backgroundColor: '#18181b',
                color: '#f8fafc',
                fontSize: '0.88rem',
                boxSizing: 'border-box',
              }}
            />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
              }}
            >
              <button
                type="button"
                disabled={isDeletingAccount}
                onClick={handleDeleteAccount}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {isDeletingAccount ? 'Deleting...' : 'Confirm Delete'}
              </button>
              <button
                type="button"
                onClick={() => setActiveSubModal(null)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #475569',
                  backgroundColor: '#090b10',
                  color: '#f8fafc',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}