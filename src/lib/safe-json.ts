/** Parse JSON without throwing on empty or malformed strings. */
export function safeJsonParse<T>(raw: string | null | undefined): T | null {
  if (raw == null) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    return null;
  }
}

/** Read a fetch body as JSON; returns null when the body is empty or invalid. */
export async function safeResponseJson<T>(res: Response): Promise<T | null> {
  const text = await res.text();
  return safeJsonParse<T>(text);
}
