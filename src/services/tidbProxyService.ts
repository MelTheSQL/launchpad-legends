export interface ProxyQueryPayload {
  action: string;
  table?: string;
  params?: Record<string, unknown>;
  sql?: string;
}

const DEFAULT_PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || '/api/tidb-proxy';

export async function runTiDBProxy<T = unknown>(
  payload: ProxyQueryPayload,
  proxyUrl: string = DEFAULT_PROXY_URL
): Promise<T> {
  const res = await fetch(proxyUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`TiDBProxy request failed with status ${res.status}`);
  }

  return (await res.json()) as T;
}

// Ready-to-wire helpers for your schema (including the renamed VSA table)
export const rtsQueries = {
  searchAll: (q: string) =>
    runTiDBProxy({ action: 'search', params: { q } }),
  getVehicles: () =>
    runTiDBProxy({ action: 'list', table: 'Vehicles' }),
  getVsaLogs: () =>
    runTiDBProxy({ action: 'list', table: 'VSA' }),
  logVsaAudit: (record: Record<string, unknown>) =>
    runTiDBProxy({ action: 'insert', table: 'VSA', params: record }),
  getDsps: () =>
    runTiDBProxy({ action: 'list', table: 'DSP' }),
  getEmployees: () =>
    runTiDBProxy({ action: 'list', table: 'Employees' }),
  getLeadership: () =>
    runTiDBProxy({ action: 'list', table: 'Leadership' }),
  getTableRowCounts: () =>
    runTiDBProxy({ action: 'table_counts' }),
};