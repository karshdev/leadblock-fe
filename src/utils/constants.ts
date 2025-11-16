// Use environment variable if set, otherwise use production URL
// For local development with proxy, set VITE_API_BASE_URL='/api' in .env
export const API_BASE_URL = 
  import.meta.env.VITE_API_BASE_URL || 
  'https://leadblock-be-1.onrender.com/api';

export const LEAD_STATUSES = ['active', 'inactive'] as const;

export const DEBOUNCE_DELAY = 300;

