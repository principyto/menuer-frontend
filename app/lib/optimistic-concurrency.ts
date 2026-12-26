/**
 * Optimistic Concurrency Pattern for QR Menuer
 *
 * Usage in loaders: include `updatedAt` in loader data
 * Usage in actions: send `expectedUpdatedAt` from hidden form field
 * On 409: show conflict toast in Spanish
 *
 * Example loader:
 *   const { data } = await getCorte(token, id);
 *   return { corte: data };
 *
 * Example form:
 *   <input type="hidden" name="expectedUpdatedAt" value={corte.updatedAt} />
 *
 * Example action:
 *   const expectedUpdatedAt = formData.get("expectedUpdatedAt") as string;
 *   try {
 *     await updateCorte(token, id, { ...data, expectedUpdatedAt });
 *   } catch (e) {
 *     if (e instanceof ApiError && e.status === 409) {
 *       return { error: getErrorMessage(e.code) };
 *     }
 *     throw e;
 *   }
 */

import { ApiError } from "./api-client";
import { getErrorMessage } from "./error-messages";

export function handleConflictError(error: unknown): string | null {
  if (error instanceof ApiError && error.status === 409) {
    return getErrorMessage(error.code);
  }
  return null;
}
