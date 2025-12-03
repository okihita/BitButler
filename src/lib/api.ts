const LISK_API_BASE = 'https://service.lisk.com/api/v3';

export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${LISK_API_BASE}${endpoint}`);
    if (!response.ok) throw new Error('API request failed');
    return response.json();
  },
  
  post: async <T>(endpoint: string, data: unknown): Promise<T> => {
    const response = await fetch(`${LISK_API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('API request failed');
    return response.json();
  },
};
