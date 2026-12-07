export async function runTidbQuery<T = Record<string, unknown>>(
  statement: string
): Promise<T[]> {
  const response = await fetch('https://tidb-proxy.vercel.app/api/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ statement }),
  });

  if (!response.ok) {
    throw new Error(`TiDB proxy error (${response.status})`);
  }

  const data = (await response.json()) as { rows?: T[] };
  return Array.isArray(data.rows) ? data.rows : [];
}