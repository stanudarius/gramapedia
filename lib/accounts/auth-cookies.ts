export const paidAccessCookie = "__Host-gramapedia-access";

export function readAuthCookie(request: Request, name: string): string | null {
  const prefix = `${name}=`;
  const matching = request.headers.get("Cookie")?.split(";")
    .map(cookie => cookie.trim()).filter(cookie => cookie.startsWith(prefix));
  if (matching?.length !== 1) return null;
  const value = matching[0].slice(prefix.length);
  return value && value.length <= 4096 ? value : null;
}

export function authCookie(name: string, value: string, maxAge: number): string {
  return `${name}=${value}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Lax`;
}
