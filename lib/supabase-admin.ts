function isPlaceholder(value: string) {
  return /your_project|your-service|placeholder|example\.supabase/i.test(value);
}

export function supabaseAdmin() {
  const rawUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
  const url = rawUrl.startsWith('//') ? `https:${rawUrl}` : rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : rawUrl ? `https://${rawUrl}` : '';
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !key || isPlaceholder(url) || isPlaceholder(key) || key.startsWith('sb_publishable_')) return null;
  return {
    url,
    headers: {
      apikey: key,
      ...(key.startsWith('sb_') ? {} : { Authorization: `Bearer ${key}` }),
      'Content-Type': 'application/json',
      'User-Agent': 'GTTTC-Server',
    },
  };
}

export async function supabaseGet<T>(path: string): Promise<T | null> {
  const client = supabaseAdmin();
  if (!client) return null;
  try {
    const response = await fetch(`${client.url}/rest/v1/${path}`, { headers: client.headers, cache: 'no-store' });
    if (!response.ok) {
      console.error('Supabase read failed:', response.status, await response.text());
      return null;
    }
    return response.json() as Promise<T>;
  } catch (error) {
    console.error('Supabase read failed:', error);
    return null;
  }
}
