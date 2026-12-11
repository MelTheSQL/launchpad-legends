import React, { useState } from 'react';
import { rtsQueries, runTiDBProxy } from '../services/tidbProxyService';

export const DatabaseBridgePanel: React.FC = () => {
  const [proxyUrl, setProxyUrl] = useState<string>(
  import.meta.env.VITE_TIDB_PROXY_URL || 
'https://tidb-proxy.vercel.app/api/query'
  );
  const [tableName, setTableName] = useState<string>('VSA');
  const [customSql, setCustomSql] = useState<string>(
    'SELECT * FROM VSA LIMIT 25;'
  );
  const [output, setOutput] = useState<string>(
    'Ready to connect to TiDBProxy for your 17-table schema (including VSA, Vehicles, DSP, Employees, Leadership).'
  );
  const [loading, setLoading] = useState<boolean>(false);

  const handleTestTable = async () => {
    setLoading(true);
    try {
      const data = await runTiDBProxy(
        { action: 'list', table: tableName, sql: customSql },
        proxyUrl
      );
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(
        `Connection info: ${
          err instanceof Error ? err.message : String(err)
        }\n\nYour frontend wiring is ready—point VITE_TIDB_PROXY_URL or /api/tidb-proxy to your TiDB Cloud handler to return live rows.`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = async (label: string, fn: () => Promise<unknown>) => {
    setLoading(true);
    try {
      const data = await fn();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(
        `[${label}] ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: '#16191d',
        border: '1px solid #363c45',
        borderRadius: 12,
        padding: 16,
        marginTop: 14,
      }}
    >
      <div style={{ fontWeight: 800, color: '#ccff00', marginBottom: 6 }}>
        TiDB Cloud / TiDBProxy Bridge (17-Table Schema)
      </div>
      <p style={{ fontSize: '0.84rem', color: '#9ca3af', marginTop: 0 }}>
        Wired for <strong>VSA</strong>, <strong>Vehicles</strong>,{' '}
        <strong>DSP</strong>, <strong>Employees</strong>,{' '}
        <strong>Leadership</strong>, and all remaining tables.
      </p>

      <label style={{ display: 'block', fontSize: '0.78rem', marginBottom: 4 }}>
        TiDBProxy Endpoint URL
      </label>
      <input
        value={proxyUrl}
        onChange={(e) => setProxyUrl(e.target.value)}
        style={{
          width: '100%',
          padding: '8px 10px',
          borderRadius: 6,
          border: '1px solid #363c45',
          background: '#0d0d0d',
          color: '#fff',
          marginBottom: 10,
          boxSizing: 'border-box',
        }}
      />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        <input
          value={tableName}
          onChange={(e) => setTableName(e.target.value)}
          placeholder="Table name (e.g. VSA)"
          style={{
            flex: '1 1 160px',
            padding: '8px 10px',
            borderRadius: 6,
            border: '1px solid #363c45',
            background: '#0d0d0d',
            color: '#fff',
          }}
        />
        <button
          type="button"
          onClick={handleTestTable}
          disabled={loading}
          style={{
            padding: '8px 14px',
            borderRadius: 6,
            border: 'none',
            background: '#ccff00',
            color: '#000',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {loading ? 'Running...' : 'Query Table'}
        </button>
        <button
          type="button"
          onClick={() => handleQuickAction('VSA List', rtsQueries.getVsaLogs)}
          style={{
            padding: '8px 12px',
            borderRadius: 6,
            border: '1px solid #363c45',
            background: '#22262c',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          Test VSA
        </button>
      </div>

      <textarea
        rows={3}
        value={customSql}
        onChange={(e) => setCustomSql(e.target.value)}
        style={{
          width: '100%',
          padding: '8px 10px',
          borderRadius: 6,
          border: '1px solid #363c45',
          background: '#0d0d0d',
          color: '#e5e7eb',
          fontFamily: 'monospace',
          fontSize: '0.8rem',
          marginBottom: 10,
          boxSizing: 'border-box',
        }}
      />

      <pre
        style={{
          background: '#0a0a0a',
          border: '1px solid #2a2a2a',
          borderRadius: 8,
          padding: 12,
          fontSize: '0.78rem',
          color: '#d4d4d8',
          overflowX: 'auto',
          margin: 0,
          whiteSpace: 'pre-wrap',
        }}
      >
        {output}
      </pre>
    </div>
  );
};