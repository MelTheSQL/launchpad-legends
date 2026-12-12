import { useCallback, useEffect, useState } from 'react';
import {
  AssociateProfileModal,
  type ProfileCurrentUser,
} from './AssociateProfileModal';

const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || `${PROXY_BASE}/api/query`;

interface ProfileAccessGateModalProps {
  isOpen: boolean;
  currentUser: ProfileCurrentUser | null;
  onClose: () => void;
  onOpenLoginModal?: () => void;
  onProfileSaved?: () => void;
}

type GateState =
  | 'idle'
  | 'checking'
  | 'access_denied'
  | 'missing_profile'
  | 'profile_ready';

export function ProfileAccessGateModal({
  isOpen,
  currentUser,
  onClose,
  onOpenLoginModal,
  onProfileSaved,
}: ProfileAccessGateModalProps) {
  const [gateState, setGateState] = useState<GateState>('idle');
  const [openEditorImmediately, setOpenEditorImmediately] =
    useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeUserId = String(
    currentUser?.employeeId || currentUser?.username || ''
  ).trim();

  const checkUserProfileExists = useCallback(async (employeeId: string) => {
    setGateState('checking');
    setErrorMsg(null);

    const safeId = employeeId.replace(/'/g, "''");
    const sql = `
      SELECT employee_id
      FROM user_profiles
      WHERE CONVERT(LOWER(TRIM(employee_id)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeId}')) USING utf8mb4)
      LIMIT 1;
    `.trim();

    try {
      const res = await fetch(PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statement: sql }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.details || data?.error || `HTTP ${res.status}`);
      }
      const rows = Array.isArray(data)
        ? data
        : Array.isArray(data?.rows)
          ? data.rows
          : Array.isArray(data?.data)
            ? data.data
            : [];

      if (rows.length > 0) {
        setOpenEditorImmediately(false);
        setGateState('profile_ready');
      } else {
        setGateState('missing_profile');
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to verify profile status'
      );
      setGateState('missing_profile');
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setGateState('idle');
      setOpenEditorImmediately(false);
      setErrorMsg(null);
      return;
    }

    if (!activeUserId) {
      setGateState('access_denied');
      return;
    }

    void checkUserProfileExists(activeUserId);
  }, [isOpen, activeUserId, checkUserProfileExists]);

  if (!isOpen) return null;

  if (gateState === 'profile_ready' && activeUserId) {
    return (
      <AssociateProfileModal
        isOpen={true}
        initialEmployeeId={activeUserId}
        initialOpenEditor={openEditorImmediately}
        currentUser={currentUser}
        onClose={onClose}
        onProfileSaved={onProfileSaved}
      />
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10001,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 380,
          backgroundColor: '#111318',
          border:
            gateState === 'access_denied'
              ? '1.5px solid #ef4444'
              : '1.5px solid #eab308',
          borderRadius: 12,
          padding: 18,
          color: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          boxSizing: 'border-box',
        }}
      >
        {gateState === 'checking' && (
          <div style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>
            Checking account profile...
          </div>
        )}

        {gateState === 'access_denied' && (
          <>
            <div
              style={{
                fontSize: '0.98rem',
                fontWeight: 800,
                color: '#fca5a5',
              }}
            >
              Access Denied -Please Log In or Create an Account
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              {onOpenLoginModal && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLoginModal();
                  }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 8,
                    border: 'none',
                    backgroundColor: '#eab308',
                    color: '#09090b',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  Log In / Create Account
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#e2e8f0',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
          </>
        )}

        {gateState === 'missing_profile' && (
          <>
            <div
              style={{
                fontSize: '0.98rem',
                fontWeight: 800,
                color: '#fde047',
              }}
            >
              You Have Not Created a Profile Yet
            </div>
            {errorMsg && (
              <div style={{ fontSize: '0.78rem', color: '#f87171' }}>
                {errorMsg}
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => {
                  setOpenEditorImmediately(true);
                  setGateState('profile_ready');
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#09090b',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                Create Profile
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#e2e8f0',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                Later
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}