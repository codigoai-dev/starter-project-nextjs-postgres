import type { NextConfig } from 'next';

// authInterrupts lets pages call unauthorized() and forbidden() to show the 401 and 403 pages.
const config: NextConfig = { experimental: { authInterrupts: true } };
export default config;
