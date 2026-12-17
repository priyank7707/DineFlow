export const AUTH_STORAGE_KEY = "adminAuth";

export const ALLOWED_ADMINS = [
  {
    name: "Priyank",
    email: "priyank7707@gmail.com",
    password: "priyank@123",
  },
  {
    name: "Ankita",
    email: "ankita13@gmail.com",
    password: "ankita@123",
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates credentials against the authorized admin accounts.
 */
export function authenticateAdmin(rawEmail, password) {
  const email = rawEmail.trim().toLowerCase();

  if (!email) {
    return { ok: false, field: "email", message: "Please fill your email " };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return {
      ok: false,
      field: "email",
      message: "Please enter a valid email address",
    };
  }

  if (!password) {
    return { ok: false, field: "password", message: "Please fill your password" };
  }

  const admin = ALLOWED_ADMINS.find(
    (entry) => entry.email.toLowerCase() === email
  );

  if (!admin) {
    return {
      ok: false,
      field: "form",
      message: "Access denied. Only authorized admin accounts can log in.",
    };
  }

  if (admin.password !== password) {
    return {
      ok: false,
      field: "password",
      message: "Incorrect password. Please try again.",
    };
  }

  return {
    ok: true,
    user: { name: admin.name, email: admin.email },
  };
}

/**
 * Returns the authorized user matching a stored email, or null if invalid.
 */
export function findAuthorizedAdmin(email) {
  if (typeof email !== "string") return null;
  const normalized = email.trim().toLowerCase();
  const admin = ALLOWED_ADMINS.find(
    (entry) => entry.email.toLowerCase() === normalized
  );
  return admin ? { name: admin.name, email: admin.email } : null;
}
