import { useState } from 'react';
import type { LangCode } from '../types/app';

export interface AccountUser {
  employeeId?: string;
  username: string;
  firstName: string;
  email: string;
}

interface ManageAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  user: AccountUser | null;
  proxyUrl?: string;
  onUpdateUser: (patch: Partial<AccountUser>) => void;
  onAccountDeleted: () => void;
}

type AccountSubModal =
  | null
  | 'profile'
  | 'username'
  | 'password'
  | 'email'
  | 'delete_confirm';

export function buildDeleteAccountPayload(employeeId: string) {
  const empId = (employeeId || '').replace(/'/g, "''");
  const sql = `DELETE FROM app_users WHERE EmployeeID = '${empId}';`;
  return { statement: sql };
}

export function ManageAccountModal({
  isOpen,
  onClose,
  lang,
  user,
  proxyUrl = import.meta.env.VITE_TIDB_PROXY_URL || '/api/query',
  onUpdateUser,
  onAccountDeleted,
}: ManageAccountModalProps) {
  const [subModal, setSubModal] = useState<AccountSubModal>(null);
  const [fieldValue, setFieldValue] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const isLoggedIn = Boolean(user && (user.username || user.firstName));

  const openSub = (target: AccountSubModal, initialVal = '') => {
    setStatusMsg(null);
    setFieldValue(initialVal);
    setSubModal(target);
  };

  const handleSaveSub = () => {
    if (!user) return;
    if (subModal === 'profile') {
      onUpdateUser({ firstName: fieldValue.trim() || user.firstName });
    } else if (subModal === 'username') {
      onUpdateUser({ username: fieldValue.trim() || user.username });
    } else if (subModal === 'email') {
      onUpdateUser({ email: fieldValue.trim() || user.email });
    }
    setSubModal(null);
  };

  const handleConfirmDeleteAccount = async () => {
    const empId = user?.employeeId || user?.username || '';
    setIsDeleting(true);
    setStatusMsg(null);
    try {
      const payload = buildDeleteAccountPayload(empId);
      const res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error(`Delete failed (${res.status})`);
      }
      setSubModal(null);
      onAccountDeleted();
      onClose();
    } catch (err) {
      setStatusMsg(
        err instanceof Error ? err.message : 'Unable to delete account'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const goldBtnStyle = {
    width: '100%',
    padding: '13px 16px',
    borderRadius: 10,
    border: 'none',
    backgroundColor: '#eab308',
    color: '#050608',
    fontSize: '0.96rem',
    fontWeight: 900,
    letterSpacing: '0.03em',
    cursor: 'pointer',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Manage Account"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSubModal(null);
          onClose();
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          backgroundColor: '#050608',
          border: '1px solid #262932',
          borderRadius: 12,
          padding: '18px 16px 24px',
          color: '#f8fafc',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: 14,
            marginBottom: 14,
            borderBottom: '1px solid #1e222b',
          }}
        >
          <strong style={{ fontSize: '1.15rem', fontWeight: 800 }}>
            Manage Account
          </strong>
          <button
            type="button"
            aria-label="Close manage account"
            onClick={() => {
              setSubModal(null);
              onClose();
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e2e8f0',
              fontSize: '1.25rem',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        {/* Top Login Status Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            marginBottom: 12,
            borderRadius: 8,
            backgroundColor: isLoggedIn
              ? 'rgba(34, 197, 94, 0.12)'
              : 'rgba(239, 68, 68, 0.12)',
            border: `1px solid ${
              isLoggedIn ? 'rgba(34, 197, 94, 0.35)' : 'rgba(239, 68, 68, 0.35)'
            }`,
            fontSize: '0.85rem',
            fontWeight: 700,
            color: isLoggedIn ? '#4ade80' : '#f87171',
          }}
        >
          <span>
            {isLoggedIn
              ? `Active Account: ${user?.username || user?.firstName} (${user?.email || 'no email'})`
              : 'Status: Not Logged In'}
          </span>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: isLoggedIn ? '#22c55e' : '#ef4444',
              display: 'inline-block',
            }}
          />
        </div>

        {/* Second Login Status Indicator */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 8,
            marginBottom: 20,
            fontSize: '0.95rem',
            fontWeight: 700,
            color: isLoggedIn ? '#22c55e' : '#ef4444',
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              backgroundColor: isLoggedIn ? '#22c55e' : '#ef4444',
              display: 'inline-block',
            }}
          />
          <span>
            {isLoggedIn
              ? `Welcome, ${user?.firstName || user?.username}`
              : 'Not Logged In'}
          </span>
        </div>

        {!subModal ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <button
              type="button"
              onClick={() => openSub('profile', user?.firstName || '')}
              style={goldBtnStyle}
            >
              UPDATE PROFILE
            </button>
            <button
              type="button"
              onClick={() => openSub('username', user?.username || '')}
              style={goldBtnStyle}
            >
              UPDATE USERNAME
            </button>
            <button
              type="button"
              onClick={() => openSub('password', '')}
              style={goldBtnStyle}
            >
              UPDATE PASSWORD
            </button>
            <button
              type="button"
              onClick={() => openSub('email', user?.email || '')}
              style={goldBtnStyle}
            >
              UPDATE EMAIL
            </button>

            <button
              type="button"
              onClick={() => openSub('delete_confirm')}
              style={{
                width: '100%',
                padding: '13px 16px',
                marginTop: 12,
                borderRadius: 10,
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#050608',
                fontSize: '0.96rem',
                fontWeight: 900,
                letterSpacing: '0.03em',
                cursor: 'pointer',
              }}
            >
              DELETE ACCOUNT
            </button>
          </div>
        ) : subModal === 'delete_confirm' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.5, color: '#f8fafc' }}>
              Are you sure you want to permanently delete the account for{' '}
              <strong>
                ({user?.username || 'unknown'}, {user?.email || 'no email'})
              </strong>
              ?
            </p>
            {statusMsg && (
              <div style={{ color: '#fca5a5', fontSize: '0.84rem' }}>
                {statusMsg}
              </div>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={() => setSubModal(null)}
                disabled={isDeleting}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteAccount}
                disabled={isDeleting}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 700, color: '#eab308' }}>
              {subModal === 'profile' && 'Update Display Name'}
              {subModal === 'username' && 'Update Username'}
              {subModal === 'password' && 'Update Password'}
              {subModal === 'email' && 'Update Email Address'}
            </label>
            <input
              type={subModal === 'password' ? 'password' : 'text'}
              value={fieldValue}
              onChange={(e) => setFieldValue(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #3f3f46',
                backgroundColor: '#141418',
                color: '#ffffff',
              }}
            />
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={() => setSubModal(null)}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#e4e4e7',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSub}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Save ({lang.toUpperCase()})
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}