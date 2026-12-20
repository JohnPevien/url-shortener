// Shared admin-token check for middleware (edge runtime) and the admin
// dashboard (Node runtime). Uses a plain constant-time loop instead of
// node:crypto, which is unavailable on the edge runtime, and instead of
// Web Crypto digests, which would force every caller async.
//
// The loop always runs over max(provided.length, expected.length) positions
// and never exits early on a mismatch, so it leaks neither the contents nor
// (beyond the loop count) the lengths. Fails closed: a missing/empty
// expected token or a missing provided token never matches.
export function tokenMatches(
  provided: string | null | undefined,
  expected: string | undefined,
): boolean {
  if (!expected || provided === undefined || provided === null) return false;
  const len = Math.max(provided.length, expected.length);
  let diff = provided.length ^ expected.length;
  for (let i = 0; i < len; i++) {
    const a = i < provided.length ? provided.charCodeAt(i) : 0;
    const b = i < expected.length ? expected.charCodeAt(i) : 0;
    diff |= a ^ b;
  }
  return diff === 0;
}
