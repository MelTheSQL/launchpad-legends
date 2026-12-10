export {
  buildUnifiedSearchSql,
  buildAssociateProfileSql,
  resolveEntityImage,
  resolveAvatarUrl,
  formatTenure,
} from '../data/tidbQueries';

export function decodeHtmlLines(raw: unknown): string[] {
  if (!raw) return [];
  const str = String(raw)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<br\s*\/?>/gi, ' | ');

  return str
    .split(/\s*\|\s*|\r?\n/)
    .map((line) => line.replace(/<[^>]+>/g, '').trim())
    .filter(Boolean);
}

export function withTenureLine(detailLines: string[]): string[] {
  const hireLine = detailLines.find((l) =>
    l.toLowerCase().startsWith('hire date:') ||
    l.toLowerCase().startsWith('hiredate:')
  );
  if (!hireLine) return detailLines;

  const datePart = hireLine.split(':').slice(1).join(':').trim();
  const parsed = new Date(datePart);
  if (Number.isNaN(parsed.getTime())) return detailLines;

  const diffMs = Date.now() - parsed.getTime();
  if (diffMs < 0) return detailLines;

  const totalMonths = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30.4375));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const tenureText =
    years > 0 ? `Tenure: ${years}y ${months}m` : `Tenure: ${months}m`;

  return [...detailLines, tenureText];
}