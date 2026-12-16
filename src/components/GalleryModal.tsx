import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { resolveDisplayName, type DisplayNameMode } from './ChatModal';

const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || 
'https://tidb-proxy.vercel.app/api/query';
const CLOUDINARY_UPLOAD_URL =
  'https://api.cloudinary.com/v1_1/MelTheSQL/image/upload';
const CLOUDINARY_UPLOAD_PRESET = 'lpl_images';
const PLACEHOLDER_EMP =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_employee.jpg';

const TRUSTED_PA_IDS = new Set(['talha', 'ashif', 'richard']);

export interface GalleryPost {
  post_id: number;
  employee_id: string;
  image_url: string;
  caption: string;
  category?: string | null;
  created_at: string;
  author_name: string;
  author_username?: string | null;
  author_avatar: string;
  author_title: string;
  author_theme: string;
  total_reactions: number;
  total_comments: number;
}

export interface GalleryComment {
  comment_id: number;
  post_id: number;
  comment_text: string;
  created_at: string;
  employee_id: string;
  author_name: string;
  author_username?: string | null;
  author_avatar: string;
  reaction_count: number;
}

export interface GalleryUser {
  employeeID?: string;
  employeeId?: string;
  EmployeeID?: string;
  empId?: string;
  name?: string;
  Name?: string;
  firstName?: string;
  username?: string;
  preferred_name?: string;
  photoUrl?: string;
  role?: string;
  Role?: string;
  tier?: string;
  isTrustedPA?: boolean;
}

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: GalleryUser | null;
  displayNameMode: DisplayNameMode;
  onOpenAuthModal?: () => void;
  onShowToast?: (type: 'success' | 'warning' | 'error', text: string) => void;
}

const REACTIONS: { type: string; emoji: string; label: string }[] = [
  { type: 'like', emoji: '👍', label: 'Like' },
  { type: 'love', emoji: '❤️', label: 'Love' },
  { type: 'laugh', emoji: '🤣', label: 'Laugh' },
  { type: 'cry', emoji: '😢', label: 'Cry' },
  { type: 'eyeroll', emoji: '🙄', label: 'Eye Roll' },
  { type: 'angry', emoji: '🤬', label: 'Angry' },
];

function escapeSql(val: string): string {
  return String(val || '').replace(/'/g, "''");
}

function resolveAvatar(raw: string | null | undefined): string {
  const val = String(raw || '').trim();
  if (
    !val ||
    val === 'null' ||
    val === 'undefined' ||
    val === 'placeholder_employee.jpg'
  ) {
    return PLACEHOLDER_EMP;
  }
  if (
    val.startsWith('http://') ||
    val.startsWith('https://') ||
    val.startsWith('data:image/')
  ) {
    return val;
  }
  const clean = val.replace(/(\.jpg|\.png)+$/i, '').replace(/[\s-]+/g, '_');
  const ext = val.toLowerCase().endsWith('.png') ? '.png' : '.jpg';
  return `https://res.cloudinary.com/melthesql/image/upload/${clean}${ext}`;
}

function formatGalleryDate(raw: string): string {
  if (!raw) return '';
  const d = new Date(String(raw).replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return String(raw);
  const datePart = d.toLocaleDateString('en-US', {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
  });
  const timePart = d.toLocaleTimeString('en-US', {
    timeZone: 'America/New_York',
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${datePart} • ${timePart}`;
}

function compressImageFile(
  file: File,
  maxDimension = 1280,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to decode image'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  displayNameMode,
  onOpenAuthModal,
  onShowToast,
}) => {
  const activeEmpId = String(
    currentUser?.employeeID ||
      currentUser?.employeeId ||
      currentUser?.EmployeeID ||
      currentUser?.empId ||
      ''
  )
    .trim()
    .toLowerCase();

  const currentDisplayName = useMemo(() => {
    if (!currentUser) return 'RTS Associate';
    return resolveDisplayName(displayNameMode, {
      firstName: currentUser.firstName,
      name: currentUser.name || currentUser.Name,
      username: currentUser.username,
      preferredName: currentUser.preferred_name,
      employeeId: activeEmpId,
    });
  }, [currentUser, displayNameMode, activeEmpId]);

  const hasGalleryAccess = useMemo(() => {
    if (!activeEmpId) return false;
    const roleStr = String(
      currentUser?.role || currentUser?.Role || currentUser?.tier || ''
    )
      .trim()
      .toUpperCase();
    const firstName = String(
      currentUser?.firstName ||
        currentUser?.name ||
        currentUser?.Name ||
        currentDisplayName
    )
      .trim()
      .split(/\s+/)[0]
      .toLowerCase();
    const isT1 =
      !roleStr ||
      roleStr === 'T1' ||
      roleStr.includes('TIER 1') ||
      roleStr.includes('TIER1') ||
      roleStr.includes('ASSOCIATE') ||
      roleStr.includes('USER') ||
      roleStr.includes('MEMBER');
    const isTrustedPA =
      Boolean(currentUser?.isTrustedPA) ||
      TRUSTED_PA_IDS.has(activeEmpId) ||
      TRUSTED_PA_IDS.has(firstName);
    return isT1 || isTrustedPA;
  }, [activeEmpId, currentUser, currentDisplayName]);

  const [posts, setPosts] = useState<GalleryPost[]>([]);
  const [isLoadingFeed, setIsLoadingFeed] = useState(false);
  const [feedError, setFeedError] = useState<string | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState<string>('');
  const [newCaption, setNewCaption] = useState<string>('');
  const [isUploadingPost, setIsUploadingPost] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [editingPost, setEditingPost] = useState<GalleryPost | null>(null);
  const [editCaptionText, setEditCaptionText] = useState<string>('');
  const [isSavingCaption, setIsSavingCaption] = useState<boolean>(false);

  const [activeCommentPost, setActiveCommentPost] = useState<GalleryPost | null>(
    null
  );
  const [comments, setComments] = useState<GalleryComment[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState<boolean>(false);
  const [newCommentText, setNewCommentText] = useState<string>('');
  const [isSubmittingComment, setIsSubmittingComment] = useState<boolean>(false);

  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editCommentText, setEditCommentText] = useState<string>('');
  const [isSavingCommentEdit, setIsSavingCommentEdit] = useState<boolean>(false);

  const notify = useCallback(
    (type: 'success' | 'warning' | 'error', text: string) => {
      if (onShowToast) {
        onShowToast(type, text);
      }
    },
    [onShowToast]
  );

  const runSql = useCallback(async (statement: string) => {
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
  }, []);

  const getGalleryFeed = useCallback(async () => {
    if (!hasGalleryAccess) return;
    setIsLoadingFeed(true);
    setFeedError(null);
    try {
      const sql = `
        SELECT
          p.post_id,
          p.employee_id,
          p.image_url,
          p.caption,
          p.category,
          p.created_at,
          COALESCE(u.preferred_name, e.Name, u.full_name, p.employee_id) AS author_name,
          au.Username AS author_username,
          COALESCE(e.PhotoURL, u.avatar_url, '') AS author_avatar,
          COALESCE(u.title, 'RTS Team Member') AS author_title,
          COALESCE(u.card_theme, 'amber') AS author_theme,
          (SELECT COUNT(*) FROM gallery_reactions r WHERE r.post_id = p.post_id) AS total_reactions,
          (SELECT COUNT(*) FROM gallery_comments c WHERE c.post_id = p.post_id) AS total_comments
        FROM gallery_posts p
        LEFT JOIN user_profiles u ON LOWER(p.employee_id) = LOWER(u.employee_id)
        LEFT JOIN Employees e ON LOWER(p.employee_id) = LOWER(e.EmployeeID)
        LEFT JOIN app_users au ON LOWER(p.employee_id) = LOWER(au.EmployeeID)
        ORDER BY p.created_at DESC;
      `;
      const rows = (await runSql(sql)) as GalleryPost[];
      setPosts(
        rows.map((r) => ({
          ...r,
          post_id: Number(r.post_id),
          total_reactions: Number(r.total_reactions || 0),
          total_comments: Number(r.total_comments || 0),
        }))
      );
    } catch (err) {
      setFeedError(
        err instanceof Error ? err.message : 'Unable to load gallery feed'
      );
    } finally {
      setIsLoadingFeed(false);
    }
  }, [hasGalleryAccess, runSql]);

  const getPostComments = useCallback(
    async (postId: number) => {
      if (!hasGalleryAccess) return;
      setIsLoadingComments(true);
      try {
        const sql = `
          SELECT
            c.comment_id,
            c.post_id,
            c.comment_text,
            c.created_at,
            c.employee_id,
            COALESCE(u.preferred_name, e.Name, u.full_name, c.employee_id) AS author_name,
            au.Username AS author_username,
            COALESCE(e.PhotoURL, u.avatar_url, '') AS author_avatar,
            (SELECT COUNT(*) FROM gallery_comment_reactions cr WHERE cr.comment_id = c.comment_id) AS reaction_count
          FROM gallery_comments c
          LEFT JOIN user_profiles u ON LOWER(c.employee_id) = LOWER(u.employee_id)
          LEFT JOIN Employees e ON LOWER(c.employee_id) = LOWER(e.EmployeeID)
          LEFT JOIN app_users au ON LOWER(c.employee_id) = LOWER(au.EmployeeID)
          WHERE c.post_id = ${Number(postId)}
          ORDER BY c.created_at ASC;
        `;
        const rows = (await runSql(sql)) as GalleryComment[];
        setComments(
          rows.map((c) => ({
            ...c,
            comment_id: Number(c.comment_id),
            post_id: Number(c.post_id),
            reaction_count: Number(c.reaction_count || 0),
          }))
        );
      } catch (err) {
        notify(
          'error',
          err instanceof Error ? err.message : 'Failed to load comments'
        );
      } finally {
        setIsLoadingComments(false);
      }
    },
    [hasGalleryAccess, notify, runSql]
  );

  useEffect(() => {
    if (isOpen && hasGalleryAccess) {
      void getGalleryFeed();
    }
  }, [isOpen, hasGalleryAccess, getGalleryFeed]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (editingPost) setEditingPost(null);
        else if (activeCommentPost) setActiveCommentPost(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, editingPost, activeCommentPost, onClose]);

  if (!isOpen) return null;

  const resolveDisplayAuthor = (
    empId: string,
    dbAuthorName: string,
    dbUsername?: string | null
  ) => {
    const cleanId = String(empId || '')
      .trim()
      .toLowerCase();
    if (currentUser && activeEmpId && cleanId === activeEmpId) {
      return resolveDisplayName(displayNameMode, {
        firstName: currentUser.firstName,
        name: dbAuthorName,
        username: currentUser.username || dbUsername,
        employeeId: empId,
      });
    }
    return resolveDisplayName(displayNameMode, {
      name: dbAuthorName,
      username: dbUsername,
      employeeId: empId,
    });
  };

 const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  setSelectedFile(file);
  try {
    const compressedDataUrl = await compressImageFile(file, 1280, 0.8);
    setPreviewDataUrl(compressedDataUrl);
  } catch (err) {
    notify(
      'error',
      err instanceof Error ? err.message : 'Could not process image'
    );
  }
};

  const handleCreateNewPost = async () => {
    if (!hasGalleryAccess || !activeEmpId) {
      notify('warning', 'T1 or Trusted PA access is required to post.');
      return;
    }
    if (!selectedFile || !previewDataUrl) {
      notify('warning', 'Tap "Click to Add a Photo" first.');
      return;
    }
    if (isUploadingPost) return;

    setIsUploadingPost(true);
    try {
      const filePayload = previewDataUrl.startsWith('data:')
        ? previewDataUrl
        : `data:image/jpeg;base64,${previewDataUrl}`;

      const uploadRes = await fetch(CLOUDINARY_UPLOAD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: filePayload,
          upload_preset: CLOUDINARY_UPLOAD_PRESET,
        }),
      });
      const uploadJson = await uploadRes.json();
      const imageUrl = String(
        uploadJson?.secure_url || uploadJson?.data?.secure_url || ''
      );

      if (!uploadRes.ok || !imageUrl) {
        throw new Error(
          uploadJson?.error?.message || 'Cloudinary upload failed'
        );
      }

      const safeEmp = escapeSql(activeEmpId);
      const safeUrl = escapeSql(imageUrl);
      const safeCaption = escapeSql(newCaption.trim());

      await runSql(`
        INSERT INTO gallery_posts (employee_id, image_url, caption, created_at)
        VALUES ('${safeEmp}', '${safeUrl}', '${safeCaption}', NOW());
      `);

      setSelectedFile(null);
      setPreviewDataUrl('');
      setNewCaption('');
      if (fileInputRef.current) fileInputRef.current.value = '';

      await getGalleryFeed();
      notify('success', 'Photo posted to The Gallery!');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to create post'
      );
    } finally {
      setIsUploadingPost(false);
    }
  };

  const handleToggleReaction = async (postId: number, reactionType: string) => {
    if (!hasGalleryAccess || !activeEmpId) return;
    const safeEmp = escapeSql(activeEmpId);
    const safeType = escapeSql(reactionType.toLowerCase());
    try {
      await runSql(`
        INSERT INTO gallery_reactions (post_id, employee_id, reaction_type)
        VALUES (${Number(postId)}, '${safeEmp}', '${safeType}')
        ON DUPLICATE KEY UPDATE reaction_type = '${safeType}';
      `);
      await getGalleryFeed();
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Could not save reaction'
      );
    }
  };

  const handleDeletePost = async (postId: number) => {
    if (!hasGalleryAccess || !postId) return;
    try {
      const safeEmp = escapeSql(activeEmpId);
      await runSql(
        `DELETE FROM gallery_posts WHERE post_id = ${Number(postId)} AND LOWER(employee_id) = '${safeEmp}';`
      );
      await getGalleryFeed();
      notify('success', 'Post deleted.');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to delete post'
      );
    }
  };

  const handleSaveEditedCaption = async () => {
    if (!hasGalleryAccess || !editingPost) return;
    setIsSavingCaption(true);
    try {
      const safeEmp = escapeSql(activeEmpId);
      const safeCaption = escapeSql(editCaptionText.trim());
      await runSql(`
        UPDATE gallery_posts
        SET caption = '${safeCaption}'
        WHERE post_id = ${Number(editingPost.post_id)}
          AND LOWER(employee_id) = '${safeEmp}';
      `);
      setEditingPost(null);
      setEditCaptionText('');
      await getGalleryFeed();
      notify('success', 'Caption updated!');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to update caption'
      );
    } finally {
      setIsSavingCaption(false);
    }
  };

  const handleDownloadPhoto = async (post: GalleryPost) => {
    if (!hasGalleryAccess || !post.image_url) return;
    try {
      const response = await fetch(post.image_url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `launchpad-post-${post.post_id}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(post.image_url, '_blank', 'noopener,noreferrer');
    }
  };

  const openCommentsForPost = async (post: GalleryPost) => {
    if (!hasGalleryAccess) return;
    setActiveCommentPost(post);
    setNewCommentText('');
    setEditingCommentId(null);
    setEditCommentText('');
    await getPostComments(post.post_id);
  };

  const handleAddPostComment = async () => {
    if (
      !hasGalleryAccess ||
      !activeCommentPost ||
      !newCommentText.trim() ||
      isSubmittingComment
    )
      return;
    setIsSubmittingComment(true);
    try {
      const safeEmp = escapeSql(activeEmpId);
      const safeText = escapeSql(newCommentText.trim());
      await runSql(`
        INSERT INTO gallery_comments (post_id, employee_id, comment_text, created_at)
        VALUES (${Number(activeCommentPost.post_id)}, '${safeEmp}', '${safeText}', NOW());
      `);
      setNewCommentText('');
      await getPostComments(activeCommentPost.post_id);
      await getGalleryFeed();
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to add comment'
      );
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleToggleCommentReaction = async (commentId: number) => {
    if (!hasGalleryAccess || !activeCommentPost) return;
    try {
      const safeEmp = escapeSql(activeEmpId);
      await runSql(`
        INSERT INTO gallery_comment_reactions (comment_id, employee_id, reaction_type)
        VALUES (${Number(commentId)}, '${safeEmp}', 'like')
        ON DUPLICATE KEY UPDATE reaction_type = 'like';
      `);
      await getPostComments(activeCommentPost.post_id);
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to react to comment'
      );
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!hasGalleryAccess || !activeCommentPost) return;
    try {
      const safeEmp = escapeSql(activeEmpId);
      await runSql(`
        DELETE FROM gallery_comments
        WHERE comment_id = ${Number(commentId)}
          AND LOWER(employee_id) = '${safeEmp}';
      `);
      await getPostComments(activeCommentPost.post_id);
      await getGalleryFeed();
      notify('success', 'Comment deleted.');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to delete comment'
      );
    }
  };

  const handleSaveEditedComment = async (commentId: number) => {
    if (
      !hasGalleryAccess ||
      !activeCommentPost ||
      !editCommentText.trim() ||
      isSavingCommentEdit
    )
      return;
    setIsSavingCommentEdit(true);
    try {
      const safeEmp = escapeSql(activeEmpId);
      const safeText = escapeSql(editCommentText.trim());
      await runSql(`
        UPDATE gallery_comments
        SET comment_text = '${safeText}'
        WHERE comment_id = ${Number(commentId)}
          AND LOWER(employee_id) = '${safeEmp}';
      `);
      setEditingCommentId(null);
      setEditCommentText('');
      await getPostComments(activeCommentPost.post_id);
      notify('success', 'Comment updated!');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to update comment'
      );
    } finally {
      setIsSavingCommentEdit(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Gallery"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10004,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        padding: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          maxWidth: 460,
          maxHeight: '92vh',
          overflow: 'hidden',
          borderRadius: 16,
          border: '1px solid #27272a',
          backgroundColor: '#121316',
          color: '#f4f4f5',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #27272a',
            padding: '12px 16px',
            flexShrink: 0,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: 900,
              letterSpacing: '0.02em',
              color: '#facc15',
            }}
          >
            The Gallery
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {hasGalleryAccess && (
              <button
                type="button"
                onClick={() => void getGalleryFeed()}
                title="Refresh Gallery"
                aria-label="Refresh Gallery"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#e4e4e7',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ↻
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Gallery"
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: '1px solid #3f3f46',
                backgroundColor: '#18181b',
                color: '#e4e4e7',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* ACCESS DENIED VIEW (T1 & Trusted PAs Only) */}
        {!hasGalleryAccess ? (
          <div
            style={{
              margin: 12,
              minHeight: 320,
              borderRadius: 12,
              border: '1px solid #18181b',
              backgroundColor: '#000000',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: '#facc15',
                }}
              >
                {activeEmpId
                  ? 'Access Denied - T1 or Trusted PA Access Required'
                  : 'Access Denied - Log in or Create an Account'}
              </span>
              {onOpenAuthModal && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAuthModal();
                  }}
                  title="Log in or Create an Account"
                  style={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: '50%',
                    border: '2px solid #facc15',
                    backgroundColor: 'transparent',
                    color: '#facc15',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </button>
              )}
            </div>

            <p
              style={{
                margin: 0,
                fontSize: '0.78rem',
                color: '#94a3b8',
                lineHeight: 1.45,
              }}
            >
              The Gallery is restricted to T1 associates and trusted PAs.
            </p>
          </div>
        ) : (
          /* AUTHORIZED GALLERY VIEW */
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {/* Upload Composer */}
            <div
              style={{
                borderRadius: 12,
                border: '1px solid #27272a',
                backgroundColor: '#18191d',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'stretch', gap: 12 }}>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    width: 96,
                    height: 112,
                    flexShrink: 0,
                    borderRadius: 12,
                    border: '1px dashed #52525b',
                    backgroundColor: '#27272a',
                    color: '#a1a1aa',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                    padding: 6,
                    cursor: 'pointer',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  {previewDataUrl ? (
                    <img
                      src={previewDataUrl}
                      alt="Selected preview"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: 8,
                      }}
                    />
                  ) : (
                    <span>
                      Click
                      <br />
                      to Add
                      <br />a<br />
                      Photo
                    </span>
                  )}
                </button>

                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <label
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: '#a3e635',
                    }}
                  >
                    Caption
                  </label>
                  <textarea
                    rows={3}
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    placeholder="Write a caption for the team..."
                    style={{
                      width: '100%',
                      resize: 'none',
                      borderRadius: 10,
                      border: '1px solid #52525b',
                      backgroundColor: '#e4e4e7',
                      color: '#18181b',
                      padding: '8px 10px',
                      fontSize: '0.85rem',
                      boxSizing: 'border-box',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={isUploadingPost || !selectedFile}
                onClick={() => void handleCreateNewPost()}
                style={{
                  width: '100%',
                  borderRadius: 10,
                  border: 'none',
                  backgroundColor: '#facc15',
                  color: '#09090b',
                  padding: '10px 14px',
                  fontSize: '0.88rem',
                  fontWeight: 900,
                  cursor:
                    isUploadingPost || !selectedFile ? 'not-allowed' : 'pointer',
                  opacity: isUploadingPost || !selectedFile ? 0.5 : 1,
                }}
              >
                {isUploadingPost ? 'Uploading Photo...' : 'Create New Post'}
              </button>
            </div>

            {feedError && (
              <div
                style={{
                  borderRadius: 8,
                  border: '1px solid rgba(248, 113, 113, 0.5)',
                  backgroundColor: 'rgba(127, 29, 29, 0.3)',
                  padding: 10,
                  fontSize: '0.78rem',
                  color: '#fca5a5',
                }}
              >
                {feedError}
              </div>
            )}

            {isLoadingFeed && posts.length === 0 ? (
              <div
                style={{
                  padding: '36px 12px',
                  textAlign: 'center',
                  fontSize: '0.78rem',
                  color: '#a1a1aa',
                }}
              >
                Loading gallery feed...
              </div>
            ) : posts.length === 0 ? (
              <div
                style={{
                  padding: '36px 12px',
                  textAlign: 'center',
                  fontSize: '0.78rem',
                  color: '#a1a1aa',
                }}
              >
                No gallery posts yet. Share the first photo above!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {posts.map((post) => {
                  const isOwnPost =
                    String(post.employee_id || '')
                      .trim()
                      .toLowerCase() === activeEmpId;
                  const displayAuthor = resolveDisplayAuthor(
                    post.employee_id,
                    post.author_name,
                    post.author_username
                  );

                  return (
                    <div
                      key={post.post_id}
                      style={{
                        borderRadius: 14,
                        border: '1px solid #27272a',
                        backgroundColor: '#18191d',
                        padding: 12,
                        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.4)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontSize: '0.9rem',
                              fontWeight: 800,
                              color: '#f4f4f5',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {displayAuthor}
                          </div>
                          <div
                            style={{
                              fontSize: '0.7rem',
                              color: '#a1a1aa',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {post.author_title}
                          </div>

                          <div
                            style={{
                              marginTop: 8,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 12,
                            }}
                          >
                            <img
                              src={resolveAvatar(post.author_avatar)}
                              alt={displayAuthor}
                              style={{
                                width: 44,
                                height: 44,
                                flexShrink: 0,
                                borderRadius: 8,
                                border: '1px solid #3f3f46',
                                objectFit: 'cover',
                              }}
                            />

                            <button
                              type="button"
                              onClick={() => void openCommentsForPost(post)}
                              title="Reactions"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#e4e4e7',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                                padding: 0,
                              }}
                            >
                              <span>{post.total_reactions}</span>
                              <span>😀</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => void openCommentsForPost(post)}
                              title="Open comments"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#e4e4e7',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                                padding: 0,
                              }}
                            >
                              <span>{post.total_comments}</span>
                              <span>💬</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => void handleDownloadPhoto(post)}
                              title="Save photo to device"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#facc15',
                                cursor: 'pointer',
                                padding: 4,
                                display: 'inline-flex',
                                alignItems: 'center',
                              }}
                            >
                              <svg
                                width="18"
                                height="18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2.2}
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
                                />
                              </svg>
                            </button>
                          </div>

                          <div
                            style={{
                              marginTop: 6,
                              fontSize: '0.7rem',
                              fontWeight: 500,
                              color: '#a1a1aa',
                            }}
                          >
                            {formatGalleryDate(post.created_at)}
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => void openCommentsForPost(post)}
                            style={{
                              width: 112,
                              height: 112,
                              borderRadius: 12,
                              border: '1px solid #3f3f46',
                              backgroundColor: '#18181b',
                              padding: 0,
                              overflow: 'hidden',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={post.image_url}
                              alt={post.caption || `Post #${post.post_id}`}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block',
                              }}
                            />
                          </button>
                          <span
                            style={{
                              marginTop: 4,
                              fontFamily: 'monospace',
                              fontSize: '0.65rem',
                              fontWeight: 600,
                              color: '#a1a1aa',
                            }}
                          >
                            {post.post_id}
                          </span>
                        </div>
                      </div>

                      {/* Six Reaction Buttons */}
                      <div
                        style={{
                          marginTop: 10,
                          display: 'grid',
                          gridTemplateColumns: 'repeat(6, 1fr)',
                          gap: 6,
                        }}
                      >
                        {REACTIONS.map((rx) => (
                          <button
                            key={rx.type}
                            type="button"
                            onClick={() =>
                              void handleToggleReaction(post.post_id, rx.type)
                            }
                            title={rx.label}
                            aria-label={rx.label}
                            style={{
                              height: 32,
                              borderRadius: 999,
                              border: '1px solid #3f3f46',
                              backgroundColor: '#121316',
                              fontSize: '0.85rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {rx.emoji}
                          </button>
                        ))}
                      </div>

                      {/* Caption + Owner Edit / Delete */}
                      <div
                        style={{
                          marginTop: 10,
                          paddingTop: 8,
                          borderTop: '1px solid rgba(39, 39, 42, 0.8)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            flex: 1,
                            textAlign: 'center',
                            fontSize: '0.78rem',
                            lineHeight: 1.45,
                            color: '#f4f4f5',
                          }}
                        >
                          {post.caption || ''}
                        </p>

                        {isOwnPost && (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 4,
                              flexShrink: 0,
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setEditingPost(post);
                                setEditCaptionText(post.caption || '');
                              }}
                              title="Edit caption"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#a1a1aa',
                                cursor: 'pointer',
                                padding: 4,
                                fontSize: '0.8rem',
                              }}
                            >
                              ✏️
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeletePost(post.post_id)}
                              title="Delete post"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#f87171',
                                cursor: 'pointer',
                                padding: 4,
                                fontSize: '0.8rem',
                              }}
                            >
                              🗑️
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Caption Modal */}
      {hasGalleryAccess && editingPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Caption"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingPost(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10006,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 16,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 380,
              borderRadius: 12,
              border: '1px solid #3f3f46',
              backgroundColor: '#141519',
              padding: 16,
              boxShadow: '0 24px 50px rgba(0, 0, 0, 0.85)',
            }}
          >
            <div
              style={{
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#facc15',
                }}
              >
                Edit Caption (Post #{editingPost.post_id})
              </span>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#a1a1aa',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="text"
                value={editCaptionText}
                onChange={(e) => setEditCaptionText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleSaveEditedCaption();
                  }
                }}
                placeholder="Enter a new caption"
                style={{
                  flex: 1,
                  height: 42,
                  borderRadius: 8,
                  border: '1px solid #52525b',
                  backgroundColor: '#27272a',
                  color: '#f4f4f5',
                  padding: '0 12px',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                disabled={isSavingCaption}
                onClick={() => void handleSaveEditedCaption()}
                style={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#facc15',
                  color: '#09090b',
                  fontSize: '1rem',
                  fontWeight: 900,
                  cursor: isSavingCaption ? 'not-allowed' : 'pointer',
                }}
              >
                {isSavingCaption ? '…' : '>'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Size Photo & Comments Modal */}
      {hasGalleryAccess && activeCommentPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Post #${activeCommentPost.post_id} Comments`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCommentPost(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10005,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            padding: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              maxWidth: 460,
              maxHeight: '92vh',
              overflow: 'hidden',
              borderRadius: 16,
              border: '1px solid #27272a',
              backgroundColor: '#121316',
              color: '#f4f4f5',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #27272a',
                padding: '12px 16px',
                flexShrink: 0,
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: '1rem',
                  fontWeight: 900,
                  color: '#facc15',
                }}
              >
                Post #{activeCommentPost.post_id}
              </h3>
              <button
                type="button"
                onClick={() => setActiveCommentPost(null)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: '1px solid #52525b',
                  backgroundColor: 'transparent',
                  color: '#d4d4d8',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '0.78rem',
                  color: '#e4e4e7',
                }}
              >
                <strong style={{ color: '#ffffff' }}>
                  {resolveDisplayAuthor(
                    activeCommentPost.employee_id,
                    activeCommentPost.author_name,
                    activeCommentPost.author_username
                  )}
                  :
                </strong>{' '}
                {activeCommentPost.caption}
              </div>

              <div
                style={{
                  overflow: 'hidden',
                  borderRadius: 12,
                  border: '1px solid #27272a',
                  backgroundColor: '#000000',
                }}
              >
                <img
                  src={activeCommentPost.image_url}
                  alt={
                    activeCommentPost.caption ||
                    `Post #${activeCommentPost.post_id}`
                  }
                  style={{
                    display: 'block',
                    maxHeight: 320,
                    width: '100%',
                    objectFit: 'contain',
                    margin: '0 auto',
                  }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="text"
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void handleAddPostComment();
                    }
                  }}
                  placeholder="Add comment..."
                  style={{
                    flex: 1,
                    height: 42,
                    borderRadius: 10,
                    border: '1px solid #3f3f46',
                    backgroundColor: '#18181b',
                    color: '#f4f4f5',
                    padding: '0 12px',
                    fontSize: '0.8rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="button"
                  disabled={isSubmittingComment || !newCommentText.trim()}
                  onClick={() => void handleAddPostComment()}
                  style={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: 10,
                    border: 'none',
                    backgroundColor: '#facc15',
                    color: '#09090b',
                    fontSize: '1rem',
                    fontWeight: 900,
                    cursor:
                      isSubmittingComment || !newCommentText.trim()
                        ? 'not-allowed'
                        : 'pointer',
                    opacity: isSubmittingComment || !newCommentText.trim() ? 0.4 : 1,
                  }}
                >
                  {isSubmittingComment ? '…' : '>'}
                </button>
              </div>

              {isLoadingComments ? (
                <div
                  style={{
                    padding: '24px 12px',
                    textAlign: 'center',
                    fontSize: '0.78rem',
                    color: '#a1a1aa',
                  }}
                >
                  Loading comments...
                </div>
              ) : comments.length === 0 ? (
                <div
                  style={{
                    padding: '24px 12px',
                    textAlign: 'center',
                    fontSize: '0.78rem',
                    color: '#a1a1aa',
                  }}
                >
                  No comments yet. Be the first to comment!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {comments.map((c) => {
                    const isMyComment =
                      String(c.employee_id || '')
                        .trim()
                        .toLowerCase() === activeEmpId;
                    const commentAuthor = resolveDisplayAuthor(
                      c.employee_id,
                      c.author_name,
                      c.author_username
                    );
                    const isEditingThis = editingCommentId === c.comment_id;

                    return (
                      <div
                        key={c.comment_id}
                        style={{
                          borderRadius: 12,
                          border: '1px solid #27272a',
                          backgroundColor: '#18191d',
                          padding: 12,
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                          }}
                        >
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              color: '#facc15',
                            }}
                          >
                            {commentAuthor} • {formatGalleryDate(c.created_at)}
                          </span>

                          {isMyComment && (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  if (isEditingThis) {
                                    setEditingCommentId(null);
                                  } else {
                                    setEditingCommentId(c.comment_id);
                                    setEditCommentText(c.comment_text);
                                  }
                                }}
                                title="Edit comment"
                                style={{
                                  background: 'transparent',
                                  border: 'none',
                                  color: '#a1a1aa',
                                  fontSize: '0.75rem',
                                  cursor: 'pointer',
                                  padding: 0,
                                }}
                              >
                                ✏️
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void handleDeleteComment(c.comment_id)
                                }
                                title="Delete comment"
                                style={{
                                  background: 'transparent',
                                  border: 'none',
                                  color: '#a1a1aa',
                                  fontSize: '0.75rem',
                                  cursor: 'pointer',
                                  padding: 0,
                                }}
                              >
                                🗑️
                              </button>
                            </div>
                          )}
                        </div>

                        <div
                          style={{
                            marginTop: 8,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <img
                            src={resolveAvatar(c.author_avatar)}
                            alt={commentAuthor}
                            style={{
                              width: 36,
                              height: 36,
                              flexShrink: 0,
                              borderRadius: 8,
                              border: '1px solid #3f3f46',
                              objectFit: 'cover',
                            }}
                          />
                          {isEditingThis ? (
                            <div
                              style={{
                                flex: 1,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <input
                                type="text"
                                value={editCommentText}
                                onChange={(e) =>
                                  setEditCommentText(e.target.value)
                                }
                                style={{
                                  flex: 1,
                                  height: 36,
                                  borderRadius: 8,
                                  border: '1px solid #52525b',
                                  backgroundColor: '#18181b',
                                  color: '#f4f4f5',
                                  padding: '0 10px',
                                  fontSize: '0.78rem',
                                  outline: 'none',
                                }}
                              />
                              <button
                                type="button"
                                disabled={isSavingCommentEdit}
                                onClick={() =>
                                  void handleSaveEditedComment(c.comment_id)
                                }
                                style={{
                                  borderRadius: 8,
                                  border: 'none',
                                  backgroundColor: '#facc15',
                                  color: '#09090b',
                                  padding: '6px 10px',
                                  fontSize: '0.75rem',
                                  fontWeight: 900,
                                  cursor: 'pointer',
                                }}
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <p
                              style={{
                                margin: 0,
                                flex: 1,
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                color: '#f4f4f5',
                              }}
                            >
                              {c.comment_text}
                            </p>
                          )}
                        </div>

                        <div
                          style={{
                            marginTop: 8,
                            display: 'flex',
                            justifyContent: 'flex-end',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              void handleToggleCommentReaction(c.comment_id)
                            }
                            style={{
                              borderRadius: 999,
                              border: '1px solid rgba(250, 204, 21, 0.8)',
                              backgroundColor: '#18181b',
                              color: '#f4f4f5',
                              padding: '2px 12px',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            <span>👍</span>
                            <span>{c.reaction_count}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};