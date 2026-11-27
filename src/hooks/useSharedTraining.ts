import { useState, useEffect, useCallback, useRef } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  writeBatch,
  serverTimestamp,
  Unsubscribe,
} from 'firebase/firestore';
import {
  auth,
  db,
  signInWithGoogle,
  signOutUser,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { Article, ArticleFeature } from '../types';

export const LOCAL_STORAGE_KEY = 'news-agent-training-v1';
export const BOOTSTRAP_ADMIN_EMAIL = 'patrickyeh12@gmail.com';
export const ALLOWED_DOMAIN_REGEX = /^$|^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/;
export const PUBLIC_CONSUMER_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
]);
export const MAX_WEIGHT_KEYS = 300;

export interface StoredWeightEntry {
  label: string;
  kind: ArticleFeature['kind'];
  weight: number;
}

export interface TrainingState {
  weights: Record<string, StoredWeightEntry>;
  votes: Record<string, 'like' | 'dislike'>;
}

export const EMPTY_TRAINING: TrainingState = { weights: {}, votes: {} };

export type WorkspaceStatus =
  | 'local'
  | 'loading'
  | 'connected'
  | 'unauthorized'
  | 'uninitialized';

const KIND_STEP: Record<ArticleFeature['kind'], number> = {
  entity: 1.0,
  topic: 0.5,
  source: 0.4,
};

export function clampWeight(val: number): number {
  const clamped = Math.max(-5, Math.min(5, val));
  return Math.round(clamped * 100) / 100;
}

const SAFE_VOTE_ID_REGEX = /^v_[0-9a-f]{8}_[0-9a-f]{8}$/;

export function makeSafeVoteId(articleId: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x811c9dc5;
  for (let i = 0; i < articleId.length; i++) {
    const ch = articleId.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + ((i + 1) & 0xff);
    h2 = Math.imul(h2, 0x01000193);
  }
  return `v_${(h1 >>> 0).toString(16)}_${(h2 >>> 0).toString(16)}`;
}

export function toVoteKey(articleIdOrKey: string): string {
  return SAFE_VOTE_ID_REGEX.test(articleIdOrKey)
    ? articleIdOrKey
    : makeSafeVoteId(articleIdOrKey);
}

export function sanitizeWeights(
  raw: Record<string, StoredWeightEntry> | undefined | null
): Record<string, StoredWeightEntry> {
  if (!raw || typeof raw !== 'object') return {};
  const validEntries: [string, StoredWeightEntry][] = [];
  for (const [key, entry] of Object.entries(raw)) {
    if (
      !key ||
      key.length > 120 ||
      !entry ||
      typeof entry.label !== 'string' ||
      (entry.kind !== 'entity' && entry.kind !== 'topic' && entry.kind !== 'source') ||
      typeof entry.weight !== 'number' ||
      !Number.isFinite(entry.weight)
    ) {
      continue;
    }
    const w = clampWeight(entry.weight);
    if (w === 0) continue;
    validEntries.push([
      key,
      {
        label: entry.label.slice(0, 80),
        kind: entry.kind,
        weight: w,
      },
    ]);
  }
  validEntries.sort((a, b) => Math.abs(b[1].weight) - Math.abs(a[1].weight));
  return Object.fromEntries(validEntries.slice(0, MAX_WEIGHT_KEYS));
}

export function loadLocalTrainingState(): TrainingState {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return EMPTY_TRAINING;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.weights === 'object' &&
      typeof parsed.votes === 'object'
    ) {
      const cleanVotes: Record<string, 'like' | 'dislike'> = {};
      for (const [k, v] of Object.entries(parsed.votes || {})) {
        if (k && (v === 'like' || v === 'dislike')) {
          cleanVotes[toVoteKey(k)] = v;
        }
      }
      return {
        weights: sanitizeWeights(parsed.weights),
        votes: cleanVotes,
      };
    }
  } catch {
    // Ignore invalid local storage
  }
  return EMPTY_TRAINING;
}

export function normalizeCompanyDomain(input: string): string {
  return input.trim().toLowerCase().replace(/^@+/, '');
}

export function validateCompanyDomain(domain: string): string | null {
  if (!ALLOWED_DOMAIN_REGEX.test(domain)) {
    return 'Enter a valid company domain like company.com (no @ or spaces).';
  }
  if (domain && PUBLIC_CONSUMER_DOMAINS.has(domain)) {
    return `"${domain}" is a public consumer email provider. Enter your company email domain instead.`;
  }
  return null;
}

export function useSharedTraining() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [workspaceStatus, setWorkspaceStatus] = useState<WorkspaceStatus>('local');
  const [allowedDomain, setAllowedDomain] = useState<string>('');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const [localTraining, setLocalTraining] = useState<TrainingState>(loadLocalTrainingState);
  const [cloudWeights, setCloudWeights] = useState<Record<string, StoredWeightEntry>>({});
  const [cloudVotes, setCloudVotes] = useState<Record<string, 'like' | 'dislike'>>({});
  const [pendingVoteIds, setPendingVoteIds] = useState<Set<string>>(() => new Set());
  const voteDocIdsRef = useRef<Set<string>>(new Set());
  const pendingVoteIdsRef = useRef<Set<string>>(new Set());
  const cloudWeightsRef = useRef<Record<string, StoredWeightEntry>>({});
  const cloudVotesRef = useRef<Record<string, 'like' | 'dislike'>>({});

  cloudWeightsRef.current = cloudWeights;
  cloudVotesRef.current = cloudVotes;

  if (fatalError) {
    throw fatalError;
  }

  const isBootstrapAdmin = Boolean(
    user?.email &&
      user.emailVerified &&
      user.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL
  );

  // Persist local fallback state whenever signed out
  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localTraining));
    } catch {
      // Ignore storage quota errors
    }
  }, [localTraining]);

  // Listen for Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      setAuthError(null);
      setSyncError(null);
    });
    return () => unsub();
  }, []);

  // Connect to shared company workspace once authenticated
  useEffect(() => {
    if (!authReady) return;

    if (!user) {
      setWorkspaceStatus('local');
      setAllowedDomain('');
      setCloudWeights({});
      setCloudVotes({});
      voteDocIdsRef.current = new Set();
      return;
    }

    let cancelled = false;
    let unsubWs: Unsubscribe | null = null;

    const initWorkspace = async () => {
      setWorkspaceStatus('loading');
      setSyncError(null);

      const wsRef = doc(db, 'workspaces', 'shared');

      try {
        let snap;
        try {
          snap = await getDoc(wsRef);
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.GET, 'workspaces/shared');
          } catch (formattedErr) {
            const msg = formattedErr instanceof Error ? formattedErr.message : '';
            if (msg.toLowerCase().includes('insufficient permissions') || msg.toLowerCase().includes('permission')) {
              if (!cancelled) {
                setWorkspaceStatus('unauthorized');
              }
              return;
            }
            throw formattedErr;
          }
        }

        if (cancelled || !snap) return;

        if (!snap.exists()) {
          const emailLower = user.email?.toLowerCase() || '';
          const parts = emailLower.split('@');
          const userDomain = parts.length === 2 ? parts[1] : '';
          const isOrgUser =
            Boolean(user.emailVerified) &&
            Boolean(userDomain) &&
            ALLOWED_DOMAIN_REGEX.test(userDomain) &&
            !PUBLIC_CONSUMER_DOMAINS.has(userDomain);

          if (isBootstrapAdmin || isOrgUser) {
            const initialDomain = isOrgUser && !isBootstrapAdmin ? userDomain : '';
            const initialVoteDomain = initialDomain || '__admin_only__';
            const seed = loadLocalTrainingState();
            const cleanWeights = sanitizeWeights(seed.weights);
            try {
              await setDoc(wsRef, {
                allowedDomain: initialDomain,
                ownerUid: user.uid,
                weights: cleanWeights,
                updatedAt: serverTimestamp(),
                updatedByUid: user.uid,
              });
            } catch (err) {
              handleFirestoreError(err, OperationType.CREATE, 'workspaces/shared');
            }

            // Seed existing local votes into workspace namespace if any
            const localVoteEntries = Object.entries(seed.votes).slice(0, 400);
            if (localVoteEntries.length > 0) {
              const batch = writeBatch(db);
              for (const [articleId, vote] of localVoteEntries) {
                const voteId = toVoteKey(articleId);
                batch.set(doc(db, 'workspaces', 'shared', 'votes', voteId), {
                  articleId: articleId.slice(0, 200),
                  vote,
                  workspaceDomain: initialVoteDomain,
                  updatedAt: serverTimestamp(),
                  updatedByUid: user.uid,
                });
              }
              try {
                await batch.commit();
              } catch (err) {
                handleFirestoreError(err, OperationType.WRITE, 'workspaces/shared/votes');
              }
            }
          } else {
            if (!cancelled) setWorkspaceStatus('uninitialized');
            return;
          }
        }

        if (cancelled) return;

        unsubWs = onSnapshot(
          wsRef,
          (docSnap) => {
            if (!docSnap.exists()) return;
            const data = docSnap.data();
            setAllowedDomain(typeof data.allowedDomain === 'string' ? data.allowedDomain : '');
            setCloudWeights(sanitizeWeights(data.weights));
            setWorkspaceStatus('connected');
          },
          (err) => {
            try {
              handleFirestoreError(err, OperationType.GET, 'workspaces/shared');
            } catch (formattedErr) {
              const msg = formattedErr instanceof Error ? formattedErr.message : '';
              if (msg.toLowerCase().includes('permission') && !isBootstrapAdmin) {
                setWorkspaceStatus('unauthorized');
                return;
              }
              setFatalError(formattedErr instanceof Error ? formattedErr : new Error(String(formattedErr)));
            }
          }
        );
      } catch (err) {
        if (!cancelled) {
          setFatalError(err instanceof Error ? err : new Error(String(err)));
        }
      }
    };

    initWorkspace();

    return () => {
      cancelled = true;
      if (unsubWs) unsubWs();
    };
  }, [authReady, user, isBootstrapAdmin]);

  // Subscribe to shared votes subcollection scoped strictly by company domain
  useEffect(() => {
    if (workspaceStatus !== 'connected' || !user) return;
    if (!isBootstrapAdmin && !allowedDomain) return;

    const votesCol = collection(db, 'workspaces', 'shared', 'votes');
    const votesQuery = isBootstrapAdmin
      ? votesCol
      : query(votesCol, where('workspaceDomain', '==', allowedDomain));

    const unsubVotes = onSnapshot(
      votesQuery,
      (snapshot) => {
        const nextVotes: Record<string, 'like' | 'dislike'> = {};
        const docIds = new Set<string>();
        snapshot.forEach((docSnap) => {
          docIds.add(docSnap.id);
          const data = docSnap.data();
          if (
            typeof data.articleId === 'string' &&
            (data.vote === 'like' || data.vote === 'dislike')
          ) {
            const key = SAFE_VOTE_ID_REGEX.test(docSnap.id)
              ? docSnap.id
              : toVoteKey(data.articleId);
            nextVotes[key] = data.vote;
          }
        });
        voteDocIdsRef.current = docIds;
        cloudVotesRef.current = nextVotes;
        setCloudVotes(nextVotes);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'workspaces/shared/votes');
        } catch (formattedErr) {
          setFatalError(formattedErr instanceof Error ? formattedErr : new Error(String(formattedErr)));
        }
      }
    );

    return () => unsubVotes();
  }, [workspaceStatus, user, isBootstrapAdmin, allowedDomain]);

  const training: TrainingState =
    workspaceStatus === 'connected'
      ? { weights: cloudWeights, votes: cloudVotes }
      : localTraining;

  const effectiveVoteDomain = allowedDomain || '__admin_only__';

  const handleSignIn = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      if (err?.code === 'auth/unauthorized-domain') {
        setAuthError(
          `Domain "${window.location.hostname}" must be added under Firebase Console → Authentication → Settings → Authorized domains before Google Sign-In works from this URL.`
        );
      } else if (err?.code !== 'auth/popup-closed-by-user') {
        setAuthError(err?.message || 'Google sign-in failed.');
      }
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOutUser();
    } catch (err: any) {
      setAuthError(err?.message || 'Sign-out failed.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const castVote = useCallback(
    async (article: Article, targetVote: 'like' | 'dislike') => {
      const voteId = toVoteKey(article.id);
      if (pendingVoteIdsRef.current.has(voteId)) {
        return;
      }

      setSyncError(null);
      const isCloud = workspaceStatus === 'connected' && Boolean(user);
      const prevWeights = isCloud ? cloudWeightsRef.current : localTraining.weights;
      const prevVotes = isCloud ? cloudVotesRef.current : localTraining.votes;

      // Support lookup by either canonical hash key or legacy raw key
      const currentVote = prevVotes[voteId] ?? prevVotes[article.id];
      const nextVotes = { ...prevVotes };
      delete nextVotes[article.id];
      const nextWeights = { ...prevWeights };

      let multiplier = 0;
      if (currentVote === targetVote) {
        delete nextVotes[voteId];
        multiplier = targetVote === 'like' ? -1 : 1;
      } else if (!currentVote) {
        nextVotes[voteId] = targetVote;
        multiplier = targetVote === 'like' ? 1 : -1;
      } else {
        nextVotes[voteId] = targetVote;
        multiplier = targetVote === 'like' ? 2 : -2;
      }

      for (const feat of article.features || []) {
        const delta = KIND_STEP[feat.kind] * multiplier;
        const existingWeight = nextWeights[feat.key]?.weight || 0;
        const updated = clampWeight(existingWeight + delta);
        if (updated === 0) {
          delete nextWeights[feat.key];
        } else {
          nextWeights[feat.key] = {
            label: feat.label,
            kind: feat.kind,
            weight: updated,
          };
        }
      }

      const sanitizedWeights = sanitizeWeights(nextWeights);

      if (!isCloud || !user) {
        setLocalTraining({ weights: sanitizedWeights, votes: nextVotes });
        return;
      }

      // Lock this article while the Firestore batch is in flight and apply optimistic state
      pendingVoteIdsRef.current.add(voteId);
      setPendingVoteIds(new Set(pendingVoteIdsRef.current));
      cloudWeightsRef.current = sanitizedWeights;
      cloudVotesRef.current = nextVotes;
      setCloudWeights(sanitizedWeights);
      setCloudVotes(nextVotes);

      const wsRef = doc(db, 'workspaces', 'shared');
      const voteRef = doc(db, 'workspaces', 'shared', 'votes', voteId);
      const batch = writeBatch(db);

      batch.update(wsRef, {
        weights: sanitizedWeights,
        updatedAt: serverTimestamp(),
        updatedByUid: user.uid,
      });

      const finalVote = nextVotes[voteId];
      if (finalVote) {
        batch.set(voteRef, {
          articleId: article.id.slice(0, 200),
          vote: finalVote,
          workspaceDomain: effectiveVoteDomain,
          updatedAt: serverTimestamp(),
          updatedByUid: user.uid,
        });
      } else {
        batch.delete(voteRef);
      }

      try {
        await batch.commit();
      } catch (err) {
        // Roll back optimistic state on write failure
        cloudWeightsRef.current = prevWeights;
        cloudVotesRef.current = prevVotes;
        setCloudWeights(prevWeights);
        setCloudVotes(prevVotes);
        try {
          handleFirestoreError(err, OperationType.WRITE, 'workspaces/shared');
        } catch (formattedErr) {
          const msg = formattedErr instanceof Error ? formattedErr.message : String(formattedErr);
          if (msg.toLowerCase().includes('permission')) {
            setFatalError(formattedErr instanceof Error ? formattedErr : new Error(msg));
          } else {
            setSyncError('Could not save vote to shared workspace. Please try again.');
          }
        }
      } finally {
        pendingVoteIdsRef.current.delete(voteId);
        setPendingVoteIds(new Set(pendingVoteIdsRef.current));
      }
    },
    [workspaceStatus, user, localTraining, effectiveVoteDomain]
  );

  const removeWeightKey = useCallback(
    async (key: string) => {
      setSyncError(null);
      if (workspaceStatus !== 'connected' || !user) {
        setLocalTraining((prev) => {
          const nextWeights = { ...prev.weights };
          delete nextWeights[key];
          return { ...prev, weights: nextWeights };
        });
        return;
      }

      const nextWeights = { ...cloudWeights };
      delete nextWeights[key];
      try {
        await updateDoc(doc(db, 'workspaces', 'shared'), {
          weights: sanitizeWeights(nextWeights),
          updatedAt: serverTimestamp(),
          updatedByUid: user.uid,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, 'workspaces/shared');
      }
    },
    [workspaceStatus, user, cloudWeights]
  );

  const resetTraining = useCallback(async () => {
    setSyncError(null);
    if (workspaceStatus !== 'connected' || !user) {
      setLocalTraining(EMPTY_TRAINING);
      return;
    }

    const docIds = Array.from(voteDocIdsRef.current);
    const wsRef = doc(db, 'workspaces', 'shared');

    try {
      const firstBatch = writeBatch(db);
      firstBatch.update(wsRef, {
        weights: {},
        updatedAt: serverTimestamp(),
        updatedByUid: user.uid,
      });
      for (const id of docIds.slice(0, 440)) {
        firstBatch.delete(doc(db, 'workspaces', 'shared', 'votes', id));
      }
      await firstBatch.commit();

      for (let i = 440; i < docIds.length; i += 450) {
        const chunk = docIds.slice(i, i + 450);
        const batch = writeBatch(db);
        for (const id of chunk) {
          batch.delete(doc(db, 'workspaces', 'shared', 'votes', id));
        }
        await batch.commit();
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'workspaces/shared');
    }
  }, [workspaceStatus, user]);

  const importTraining = useCallback(
    async (parsed: { weights: Record<string, StoredWeightEntry>; votes: Record<string, 'like' | 'dislike'> }) => {
      setSyncError(null);
      const sanitizedWeights = sanitizeWeights(parsed.weights);
      const cleanVotes: Record<string, 'like' | 'dislike'> = {};
      for (const [k, v] of Object.entries(parsed.votes || {})) {
        if (k && (v === 'like' || v === 'dislike')) cleanVotes[toVoteKey(k)] = v;
      }

      if (workspaceStatus !== 'connected' || !user) {
        setLocalTraining({ weights: sanitizedWeights, votes: cleanVotes });
        return;
      }

      const wsRef = doc(db, 'workspaces', 'shared');
      const voteEntries = Object.entries(cleanVotes);

      try {
        const firstBatch = writeBatch(db);
        firstBatch.update(wsRef, {
          weights: sanitizedWeights,
          updatedAt: serverTimestamp(),
          updatedByUid: user.uid,
        });
        for (const [articleKey, vote] of voteEntries.slice(0, 440)) {
          firstBatch.set(doc(db, 'workspaces', 'shared', 'votes', toVoteKey(articleKey)), {
            articleId: articleKey.slice(0, 200),
            vote,
            workspaceDomain: effectiveVoteDomain,
            updatedAt: serverTimestamp(),
            updatedByUid: user.uid,
          });
        }
        await firstBatch.commit();

        for (let i = 440; i < voteEntries.length; i += 450) {
          const chunk = voteEntries.slice(i, i + 450);
          const batch = writeBatch(db);
          for (const [articleKey, vote] of chunk) {
            batch.set(doc(db, 'workspaces', 'shared', 'votes', toVoteKey(articleKey)), {
              articleId: articleKey.slice(0, 200),
              vote,
              workspaceDomain: effectiveVoteDomain,
              updatedAt: serverTimestamp(),
              updatedByUid: user.uid,
            });
          }
          await batch.commit();
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'workspaces/shared');
      }
    },
    [workspaceStatus, user, effectiveVoteDomain]
  );

  const updateCompanyDomain = useCallback(
    async (rawInput: string): Promise<string | null> => {
      if (!user || !isBootstrapAdmin || workspaceStatus !== 'connected') {
        return 'Only the workspace admin can update the company domain.';
      }
      const normalized = normalizeCompanyDomain(rawInput);
      const validationError = validateCompanyDomain(normalized);
      if (validationError) return validationError;

      const targetVoteDomain = normalized || '__admin_only__';
      const docIds = Array.from(voteDocIdsRef.current);

      try {
        const firstBatch = writeBatch(db);
        firstBatch.update(doc(db, 'workspaces', 'shared'), {
          allowedDomain: normalized,
          updatedAt: serverTimestamp(),
          updatedByUid: user.uid,
        });
        for (const id of docIds.slice(0, 440)) {
          firstBatch.update(doc(db, 'workspaces', 'shared', 'votes', id), {
            workspaceDomain: targetVoteDomain,
            updatedAt: serverTimestamp(),
            updatedByUid: user.uid,
          });
        }
        await firstBatch.commit();

        for (let i = 440; i < docIds.length; i += 450) {
          const chunk = docIds.slice(i, i + 450);
          const batch = writeBatch(db);
          for (const id of chunk) {
            batch.update(doc(db, 'workspaces', 'shared', 'votes', id), {
              workspaceDomain: targetVoteDomain,
              updatedAt: serverTimestamp(),
              updatedByUid: user.uid,
            });
          }
          await batch.commit();
        }
        return null;
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'workspaces/shared');
      }
    },
    [user, isBootstrapAdmin, workspaceStatus]
  );

  return {
    user,
    authReady,
    authBusy,
    authError,
    syncError,
    isBootstrapAdmin,
    workspaceStatus,
    allowedDomain,
    training,
    pendingVoteIds,
    handleSignIn,
    handleSignOut,
    castVote,
    removeWeightKey,
    resetTraining,
    importTraining,
    updateCompanyDomain,
  };
}
