/**
 * Central test data. Credentials come from environment variables when set,
 * falling back to the values from the original spec.
 */
export const users = {
  admin: {
    email: process.env.ADMIN_EMAIL ?? 'admin@parkmate.ai',
    password: process.env.ADMIN_PASSWORD ?? 'BEReports@123',
    displayName: 'Parkmate Admin',
  },
  invalidPassword: process.env.ADMIN_INVALID_PASSWORD ?? 'User@123456789',
} as const;

export const routes = {
  login: '/login',
} as const;
