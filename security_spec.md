# Security Specification — Shared Company Wind News Workspace

## 1. Data Invariants
1. **Verified Identity Required**: Every read, list, create, update, or delete operation requires `request.auth != null` AND `request.auth.token.email_verified == true`.
2. **Company-Domain Access Boundary**:
   - Only the bootstrapped admin (`patrickyeh12@gmail.com`) can initially create `/workspaces/shared` and configure `allowedDomain`.
   - Public consumer domains (`gmail.com`, `googlemail.com`, `yahoo.com`, `hotmail.com`, `outlook.com`, `icloud.com`) are rejected as `allowedDomain` so personal accounts outside the admin cannot become a shared company pool.
   - Any verified user whose email domain matches `/workspaces/shared.allowedDomain` can read/update shared `weights` and read/create/update/delete `/workspaces/shared/votes/{voteId}`.
3. **Master Gate & Query Isolation**:
   - Single-doc `get`, `create`, `update`, `delete` on `/workspaces/{workspaceId}/votes/{voteId}` verify membership via `get(/databases/$(database)/documents/workspaces/$(workspaceId))` and enforce `workspaceDomain` equality against the parent workspace.
   - `list` queries on `/workspaces/{workspaceId}/votes` evaluate `resource.data.workspaceDomain` directly against the authenticated user's verified email domain (zero `get()` calls in `allow list`).
4. **Immutable & Server-Time Integrity**:
   - `ownerUid` on `/workspaces/shared` and `articleId` on `votes` are immutable after creation.
   - `updatedAt` must equal `request.time`; `updatedByUid` must equal `request.auth.uid`.
   - No PII (`email`, `phone`, `address`) is stored in shared workspace or vote documents.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unverified Email Admin Spoof**: `auth = { uid: 'u1', token: { email: 'patrickyeh12@gmail.com', email_verified: false } }` attempting `get` or `create` on `/workspaces/shared`.
2. **External Personal Account Read**: `auth = { uid: 'u2', token: { email: 'stranger@gmail.com', email_verified: true } }` attempting `get` on `/workspaces/shared`.
3. **Wrong Company Domain List Scrape**: `auth = { uid: 'u3', token: { email: 'user@competitor.com', email_verified: true } }` attempting `list` on `/workspaces/shared/votes` when `allowedDomain == 'acmewind.com'`.
4. **Shadow Field Injection on Workspace**: Authorized company member updating `/workspaces/shared` with `{ weights: {}, updatedAt: serverTimestamp(), updatedByUid: 'u4', isAdmin: true }`.
5. **Domain Hijack by Non-Admin Teammate**: Authorized company member (`user@acmewind.com`) updating `allowedDomain` to `'evil.com'`.
6. **Public Consumer Domain Assignment**: Bootstrapped admin attempting to set `allowedDomain: 'gmail.com'` on `/workspaces/shared`.
7. **Identity Spoofing on Vote Create**: Authorized member (`uid: 'u4'`) creating `/workspaces/shared/votes/v1` with `updatedByUid: 'victim-uid'`.
8. **Cross-Domain Vote Poisoning**: Authorized member (`user@acmewind.com`) creating `/workspaces/shared/votes/v1` with `workspaceDomain: 'competitor.com'`.
9. **Vote Value Poisoning**: Authorized member creating `/workspaces/shared/votes/v1` with `vote: 'superlike'` or 500KB string.
10. **Immutable ArticleId Mutation**: Authorized member updating `/workspaces/shared/votes/v1` and modifying `articleId`.
11. **Client-Forged Timestamp**: Authorized member updating `/workspaces/shared` with `updatedAt: new Date('2020-01-01')` instead of `serverTimestamp()`.
12. **Path ID Poisoning**: Authorized member creating `/workspaces/shared/votes/bad$id.with.dots` violating `^[a-zA-Z0-9_\-]+$`.
