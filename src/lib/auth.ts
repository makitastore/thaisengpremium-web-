/**
 * Mock authentication for the prototype.
 *
 * The real site only lets accounts created by Thai Seng sign in (no
 * self-registration). Replace `findDemoUser` with the real identity provider
 * (and map each user to a Business Central Customer No.) before go-live.
 * The session cookie here is NOT signed: it is for demos only.
 */
export const SESSION_COOKIE = "tsp_session";

export type SessionUser = {
  email: string;
  name: string;
  company: string;
  country: string;
  /** Business Central Customer No. this account orders for. */
  customerNo: string;
};

const DEMO_USERS: (SessionUser & { password: string })[] = [
  {
    email: "demo@thaisengpremium.test",
    password: "demo1234",
    name: "Demo Dealer",
    company: "Makita Demo Subsidiary",
    country: "Australia",
    customerNo: "C-DEMO-001",
  },
];

export function findDemoUser(email: string, password: string) {
  const u = DEMO_USERS.find(
    (d) => d.email.toLowerCase() === email.trim().toLowerCase() && d.password === password,
  );
  if (!u) return null;
  const { password: _pw, ...user } = u;
  void _pw;
  return user;
}

export function encodeSession(user: SessionUser) {
  return Buffer.from(JSON.stringify(user)).toString("base64url");
}

export function decodeSession(value: string | undefined): SessionUser | null {
  if (!value) return null;
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}
