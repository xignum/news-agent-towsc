/**
 * Security Rules Payload-First Specification Tests ("Dirty Dozen")
 * Verifies identity, domain isolation, schema bounds, immutability, and query guards.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unverified Email Admin Spoof',
    operation: 'get',
    path: '/workspaces/shared',
    auth: { uid: 'u1', email: 'patrickyeh12@gmail.com', email_verified: false },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'External Personal Account Read',
    operation: 'get',
    path: '/workspaces/shared',
    auth: { uid: 'u2', email: 'stranger@gmail.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Wrong Company Domain List Scrape',
    operation: 'list',
    path: '/workspaces/shared/votes',
    auth: { uid: 'u3', email: 'user@competitor.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow Field Injection on Workspace',
    operation: 'update',
    path: '/workspaces/shared',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      allowedDomain: 'acmewind.com',
      ownerUid: 'admin-uid',
      weights: {},
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'u4',
      isAdmin: true,
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Domain Hijack by Non-Admin Teammate',
    operation: 'update',
    path: '/workspaces/shared',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      allowedDomain: 'evil.com',
      ownerUid: 'admin-uid',
      weights: {},
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'u4',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Public Consumer Domain Assignment',
    operation: 'update',
    path: '/workspaces/shared',
    auth: { uid: 'admin-uid', email: 'patrickyeh12@gmail.com', email_verified: true },
    payload: {
      allowedDomain: 'gmail.com',
      ownerUid: 'admin-uid',
      weights: {},
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'admin-uid',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Identity Spoofing on Vote Create',
    operation: 'create',
    path: '/workspaces/shared/votes/art_1',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      articleId: 'art_1',
      vote: 'like',
      workspaceDomain: 'acmewind.com',
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'victim-uid',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Cross-Domain Vote Poisoning',
    operation: 'create',
    path: '/workspaces/shared/votes/art_1',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      articleId: 'art_1',
      vote: 'like',
      workspaceDomain: 'competitor.com',
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'u4',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Vote Value Poisoning',
    operation: 'create',
    path: '/workspaces/shared/votes/art_1',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      articleId: 'art_1',
      vote: 'superlike',
      workspaceDomain: 'acmewind.com',
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'u4',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Immutable ArticleId Mutation',
    operation: 'update',
    path: '/workspaces/shared/votes/art_1',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      articleId: 'tampered_article',
      vote: 'dislike',
      workspaceDomain: 'acmewind.com',
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'u4',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client-Forged Timestamp',
    operation: 'update',
    path: '/workspaces/shared',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      allowedDomain: 'acmewind.com',
      ownerUid: 'admin-uid',
      weights: {},
      updatedAt: '2020-01-01T00:00:00Z',
      updatedByUid: 'u4',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Path ID Poisoning',
    operation: 'create',
    path: '/workspaces/shared/votes/bad$id.with.dots',
    auth: { uid: 'u4', email: 'analyst@acmewind.com', email_verified: true },
    payload: {
      articleId: 'art_1',
      vote: 'like',
      workspaceDomain: 'acmewind.com',
      updatedAt: 'REQUEST_TIME',
      updatedByUid: 'u4',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
];
