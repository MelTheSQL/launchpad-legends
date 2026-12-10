export interface QuickSearchButtonItem {
  id: string;
  icon: string;
  label: string;
  searchQuery: string;
}

export interface RandomDbQueryItem {
  key: string;
  label: string;
  sql: string;
}

export const DOUBLE_RAINBOW_URL =
  'https://res.cloudinary.com/melthesql/image/upload/double_rainbow.jpg';

export const PLACEHOLDER_VAN =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_van.jpg';

export const PLACEHOLDER_EMP =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_employee.jpg';

export const QUICK_SEARCH_BUTTONS: QuickSearchButtonItem[] = [
  {
    id: 'long-island',
    icon: '📍',
    label: 'Long Island Sites',
    searchQuery: 'Long Island',
  },
  {
    id: 'acronyms',
    icon: '📖',
    label: 'Terms & Acronyms',
    searchQuery: 'ALL_ACRONYMS',
  },
  {
    id: 'team',
    icon: '🦺',
    label: 'The Team',
    searchQuery: 'OUR_TEAM',
  },
  {
    id: 'leaders',
    icon: '🫡',
    label: 'Our Fearless Leaders',
    searchQuery: 'OUR_LEADERS',
  },
  {
    id: 'grounded',
    icon: '🚐',
    label: 'Grounded / Deactivated Vans',
    searchQuery: 'BENCH_VANS',
  },
];

export const RANDOM_DB_QUERIES: RandomDbQueryItem[] = [
  {
    key: 'vehicles',
    label: 'Vehicles',
    sql: 'SELECT * FROM Vehicles LIMIT 5;',
  },
  {
    key: 'employees',
    label: 'Employees',
    sql: 'SELECT * FROM Employees LIMIT 5;',
  },
  {
    key: 'leadership',
    label: 'Leadership',
    sql: 'SELECT * FROM Leadership LIMIT 5;',
  },
  {
    key: 'vsa',
    label: 'VSA',
    sql: 'SELECT * FROM VSA LIMIT 5;',
  },
];

export function buildUnifiedSearchSql(rawTerm: string): string {
  const searchTerm = rawTerm.trim().replace(/'/g, "''");
  const upperTerm = searchTerm.toUpperCase();

  return `
    SELECT
      CONVERT('Acronym' USING utf8mb4) AS entity_type,
      CONVERT(Term USING utf8mb4) AS identifier,
      CONVERT(CONCAT(Term, ' — ', FullName) USING utf8mb4) AS title,
      CONVERT(LEFT(IFNULL(Definition, ''), 95) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT('Term: ', Term, '<br>Full Name: ', IFNULL(FullName, 'N/A'), '<br>Definition: ', IFNULL(Definition, 'N/A'), IF(Context IS NOT NULL AND Context != '', CONCAT('<br>Context: ', Context), '')) USING utf8mb4) AS details,
      CONVERT(CONCAT('svg_acronym:', IFNULL(Term, 'ABC')) USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM Acronyms
    WHERE '${upperTerm}' = 'ALL_ACRONYMS'
       OR LOWER(Term) LIKE LOWER('%${searchTerm}%')
       OR LOWER(FullName) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Definition) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Node' USING utf8mb4) AS entity_type,
      CONVERT(Site USING utf8mb4) AS identifier,
      CONVERT(CONCAT(Site, ' • ', IFNULL(Location, 'Facility')) USING utf8mb4) AS title,
      CONVERT(CONCAT('Location: ', IFNULL(Location, 'N/A'), ' &nbsp;|&nbsp; Type: ', IFNULL(Type, 'N/A')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'Site Code: ', IFNULL(Site, 'N/A'),
        '<br>Type: ', IFNULL(Type, 'N/A'),
        '<br>Location: ', IFNULL(Location, 'N/A'),
        '<br>Address: ', IFNULL(Address, 'N/A'),
        '<br>Area: ', IFNULL(Area, 'N/A'),
        '<br>Station Manager: ', IFNULL(StationManager, 'N/A')
      ) USING utf8mb4) AS details,
      CONVERT(
        CASE
          WHEN PhotoURL IS NOT NULL AND TRIM(PhotoURL) != '' AND PhotoURL != 'placeholder_van.jpg' THEN PhotoURL
          WHEN Address IS NOT NULL AND TRIM(Address) != '' THEN CONCAT('node_street:', IFNULL(Site, 'NODE'), '|', TRIM(Address))
          ELSE CONCAT('svg_node:', IFNULL(Site, 'NODE'))
        END
      USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM Nodes
    WHERE LOWER(Site) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Type) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Location) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Address) LIKE LOWER('%${searchTerm}%')
       OR LOWER(County) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Area) LIKE LOWER('%${searchTerm}%')
       OR LOWER(StationManager) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Vehicle' USING utf8mb4) AS entity_type,
      CONVERT(v.VIN USING utf8mb4) AS identifier,
      CONVERT(CONCAT(IFNULL(v.VanNumber, 'Unknown Van'), ' (', IFNULL(v.DSP, 'Unassigned DSP'), ')') USING utf8mb4) AS title,
      CONVERT(CONCAT('VIN: ', IFNULL(v.VIN, 'N/A'), '<br>DSP: ', IFNULL(v.DSP, 'N/A')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'VIN: ', IFNULL(v.VIN, 'N/A'), '<br>',
        'DSP: ', IFNULL(v.DSP, 'N/A'), '<br>',
        IFNULL(CAST(v.Year AS CHAR), ''), ' ', IFNULL(v.Make, ''), ' ', IFNULL(v.Model, ''), '<br>',
        'Status: ', IFNULL(v.Status, 'N/A'),
        '<br>Last VSA Audit: ', IFNULL(vsa.last_audit, 'None on record'),
        IF(v.Description IS NOT NULL AND v.Description != '', CONCAT('<br>Specs: ', v.Description), '')
      ) USING utf8mb4) AS details,
      CONVERT(CASE
        WHEN LOWER(TRIM(IFNULL(v.Color, ''))) NOT IN ('white', 'blue') THEN 'placeholder_van.jpg'
        ELSE LOWER(REPLACE(CONCAT(IFNULL(v.Make, ''), '_', IFNULL(v.Model, ''), '_', IFNULL(CAST(v.Year AS CHAR), ''), '_', IFNULL(v.Color, ''), '.jpg'), ' ', '_'))
      END USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM Vehicles v
    LEFT JOIN (
      SELECT VIN, DATE_FORMAT(MAX(Date), '%Y-%m-%d') AS last_audit
      FROM VSA
      GROUP BY VIN
    ) vsa ON CONVERT(v.VIN USING utf8mb4) = CONVERT(vsa.VIN USING utf8mb4)
    WHERE ('${upperTerm}' = 'BENCH_VANS' AND UPPER(IFNULL(v.Status, '')) IN ('GROUNDED', 'DEACTIVATED'))
       OR LOWER(v.VIN) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.VanNumber) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.Make) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.Model) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.DSP) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('DSP' USING utf8mb4) AS entity_type,
      CONVERT(ID USING utf8mb4) AS identifier,
      CONVERT(CONCAT(Name, ' (', ID, ')') USING utf8mb4) AS title,
      CONVERT(CONCAT('DSP Code: ', IFNULL(ID, 'N/A'), ' &nbsp;|&nbsp; USDOT: ', IFNULL(CAST(USDOT AS CHAR), 'N/A')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'DSP ID: ', IFNULL(ID, 'N/A'),
        '<br>Company Name: ', IFNULL(Name, 'N/A'),
        '<br>USDOT: ', IFNULL(CAST(USDOT AS CHAR), 'N/A'),
        '<br>Site: ', IFNULL(Site, 'N/A'),
        '<br>Contact: ', IFNULL(Contact, 'N/A'),
        '<br>Manager: ', IFNULL(Manager, 'N/A')
      ) USING utf8mb4) AS details,
      CONVERT(CONCAT('svg_dsp:', IFNULL(ID, 'DSP'), '|', IFNULL(CAST(USDOT AS CHAR), 'N/A')) USING utf8mb4) AS image_url,
      CONVERT(Email USING utf8mb4) AS email,
      0 AS has_profile
    FROM DSP
    WHERE LOWER(Name) LIKE LOWER('%${searchTerm}%')
       OR LOWER(ID) LIKE LOWER('%${searchTerm}%')
       OR LOWER(CAST(USDOT AS CHAR)) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Leadership' USING utf8mb4) AS entity_type,
      CONVERT(l.EmployeeID USING utf8mb4) AS identifier,
      CONVERT(l.Name USING utf8mb4) AS title,
      CONVERT(CONCAT('ID: ', IFNULL(l.EmployeeID, 'N/A'), ' &nbsp;|&nbsp; Rank: ', IFNULL(l.Level, IFNULL(l.Title, 'Leadership'))) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'Employee ID: ', IFNULL(l.EmployeeID, 'N/A'),
        '<br>Title: ', IFNULL(l.Title, 'N/A'),
        '<br>Level / Rank: ', IFNULL(l.Level, 'N/A'),
        '<br>Hire Date: ', IFNULL(CAST(e.HireDate AS CHAR), 'N/A'),
        '<br>Skills/Experience: ', IFNULL(e.Skills, 'N/A'),
        '<br>History: ', IFNULL(e.History, 'N/A'),
        '<br>Schedule: ', IFNULL(l.Schedule, IFNULL(e.Schedule, 'N/A')),
        '<br>Shift: ', IFNULL(l.Shift, IFNULL(e.Shift, 'N/A'))
      ) USING utf8mb4) AS details,
      CONVERT(COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') USING utf8mb4) AS image_url,
      CONVERT(l.Email USING utf8mb4) AS email,
      CASE WHEN up.employee_id IS NOT NULL THEN 1 ELSE 0 END AS has_profile
    FROM Leadership l
    LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4)
    LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4)
    WHERE ('${upperTerm}' = 'OUR_LEADERS' AND LOWER(IFNULL(l.Shift, '')) IN ('rts', 'loadout'))
       OR LOWER(l.Name) LIKE LOWER('%${searchTerm}%')
       OR LOWER(l.EmployeeID) LIKE LOWER('${searchTerm}%')
       OR LOWER(l.Title) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Employee' USING utf8mb4) AS entity_type,
      CONVERT(e.EmployeeID USING utf8mb4) AS identifier,
      CONVERT(e.Name USING utf8mb4) AS title,
      CONVERT(CONCAT('ID: ', IFNULL(e.EmployeeID, 'N/A'), ' &nbsp;|&nbsp; Rank: ', IFNULL(e.Role, 'Associate')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'Employee ID: ', IFNULL(e.EmployeeID, 'N/A'),
        '<br>Role / Rank: ', IFNULL(e.Role, 'N/A'),
        '<br>Hire Date: ', IFNULL(CAST(e.HireDate AS CHAR), 'N/A'),
        '<br>Skills/Experience: ', IFNULL(e.Skills, 'N/A'),
        '<br>History: ', IFNULL(e.History, 'N/A'),
        '<br>Schedule: ', IFNULL(e.Schedule, 'N/A'),
        '<br>Shift: ', IFNULL(e.Shift, 'N/A'),
        '<br>Direct Manager: ', IFNULL(e.ManagerID, 'N/A')
      ) USING utf8mb4) AS details,
      CONVERT(COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      CASE WHEN up.employee_id IS NOT NULL THEN 1 ELSE 0 END AS has_profile
    FROM Employees e
    LEFT JOIN Leadership l ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4)
    LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4)
    WHERE l.EmployeeID IS NULL
      AND (
        ('${upperTerm}' = 'OUR_TEAM' AND LOWER(IFNULL(e.Role, '')) LIKE '%t1%')
        OR LOWER(e.Name) LIKE LOWER('%${searchTerm}%')
        OR LOWER(e.EmployeeID) LIKE LOWER('${searchTerm}%')
        OR LOWER(e.Role) LIKE LOWER('%${searchTerm}%')
      );
  `.trim();
}

export function buildAssociateProfileSql(rawTargetId: string): string {
  const targetId = String(rawTargetId || 'xmelinqu')
    .trim()
    .replace(/'/g, "''");

  return `
    SELECT
      COALESCE(up.employee_id, e.EmployeeID, l.EmployeeID, '${targetId}') AS employee_id,
      COALESCE(
        NULLIF(TRIM(up.preferred_name), ''),
        NULLIF(TRIM(au.Name), ''),
        SUBSTRING_INDEX(NULLIF(TRIM(e.Name), ''), ' ', 1),
        SUBSTRING_INDEX(NULLIF(TRIM(l.Name), ''), ' ', 1),
        '${targetId}'
      ) AS display_name,
      up.preferred_name,
      COALESCE(NULLIF(TRIM(up.title), ''), NULLIF(TRIM(l.Title), ''), NULLIF(TRIM(e.Role), ''), 'RTS Team Member') AS title,
      COALESCE(NULLIF(TRIM(up.department), ''), NULLIF(TRIM(l.Shift), ''), NULLIF(TRIM(e.Shift), ''), 'RTS') AS department,
      up.pronouns,
      up.status_message,
      up.bio,
      up.skills,
      up.trainings,
      up.shift_history,
      COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') AS avatar_url,
      up.banner_url,
      up.card_theme,
      e.HireDate AS hire_date
    FROM (SELECT '${targetId}' AS target_id) req
    LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
    LEFT JOIN app_users au ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
    LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
    LEFT JOIN Leadership l ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4);
  `.trim();
}

function makeNodeSvg(siteCode: string): string {
  const safeSite = encodeURIComponent(siteCode || 'NODE');
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%2318181b"/><rect x="6" y="6" width="228" height="148" rx="9" fill="none" stroke="%23eab308" stroke-opacity="0.5" stroke-width="2"/><path d="M120 34c-13.2 0-24 10.8-24 24 0 18 24 42 24 42s24-24 24-42c0-13.2-10.8-24-24-24zm0 32.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17z" fill="%23eab308"/><text x="120" y="124" fill="%23f4f4f5" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">${safeSite}</text><text x="120" y="142" fill="%23a1a1aa" font-family="sans-serif" font-size="10" text-anchor="middle">FACILITY NODE</text></svg>`;
}

export function resolveEntityImage(entityType: string, rawInput: unknown): string {
  const type = String(entityType || '').trim();
  const rawUrl = rawInput ? String(rawInput).trim() : '';

  if (rawUrl === 'placeholder_van.jpg') return PLACEHOLDER_VAN;
  if (rawUrl === 'placeholder_employee.jpg') return PLACEHOLDER_EMP;

  if (rawUrl.startsWith('node_street:')) {
    const [site] = rawUrl.replace('node_street:', '').split('|');
    return makeNodeSvg(site);
  }

  if (rawUrl.startsWith('svg_node:')) {
    return makeNodeSvg(rawUrl.replace('svg_node:', ''));
  }

  if (rawUrl.startsWith('svg_dsp:')) {
    const [code, dot] = rawUrl.replace('svg_dsp:', '').split('|');
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%2318181b"/><rect x="6" y="6" width="228" height="148" rx="9" fill="none" stroke="%23eab308" stroke-width="2"/><text x="120" y="34" fill="%23eab308" font-family="sans-serif" font-size="11" font-weight="bold" letter-spacing="2" text-anchor="middle">DELIVERY PARTNER</text><text x="120" y="86" fill="%23ffffff" font-family="sans-serif" font-size="34" font-weight="900" letter-spacing="3" text-anchor="middle">${encodeURIComponent(code || 'DSP')}</text><rect x="46" y="108" width="148" height="26" rx="6" fill="%2327272a"/><text x="120" y="125" fill="%23eab308" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">USDOT: ${encodeURIComponent(dot || 'N/A')}</text></svg>`;
  }

  if (rawUrl.startsWith('svg_acronym:')) {
    const term = encodeURIComponent(rawUrl.replace('svg_acronym:', ''));
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%2318181b"/><rect x="6" y="6" width="228" height="148" rx="9" fill="none" stroke="%2338bdf8" stroke-opacity="0.5" stroke-width="2"/><text x="120" y="88" fill="%2338bdf8" font-family="sans-serif" font-size="30" font-weight="900" text-anchor="middle">${term}</text><text x="120" y="132" fill="%23a1a1aa" font-family="sans-serif" font-size="11" text-anchor="middle">RTS ACRONYM</text></svg>`;
  }

  if (!rawUrl || rawUrl === 'null' || rawUrl === 'undefined' || rawUrl === 'N/A') {
    if (type === 'Vehicle') return PLACEHOLDER_VAN;
    if (type === 'Employee' || type === 'Leadership') return PLACEHOLDER_EMP;
    return '';
  }

  if (
    rawUrl.startsWith('http://') ||
    rawUrl.startsWith('https://') ||
    rawUrl.startsWith('data:image/')
  ) {
    return rawUrl;
  }

  let clean = rawUrl.replace(/(\.jpg|\.png)+$/i, '');
  clean =
    type === 'Vehicle'
      ? clean
          .replace(/mercedes[-\s]*benz/gi, 'mercedes_benz')
          .replace(/[\s-]+/g, '_')
          .toLowerCase()
      : clean.replace(/[\s-]+/g, '_');
  const ext = rawUrl.toLowerCase().endsWith('.png') ? '.png' : '.jpg';
  return `https://res.cloudinary.com/melthesql/image/upload/${clean}${ext}`;
}

export function resolveAvatarUrl(raw: unknown): string {
  const val = String(raw || '').trim();
  if (
    !val ||
    val === 'null' ||
    val === 'undefined' ||
    val === 'placeholder_employee.jpg'
  ) {
    return PLACEHOLDER_EMP;
  }
  if (
    val.startsWith('http://') ||
    val.startsWith('https://') ||
    val.startsWith('data:image/')
  ) {
    return val;
  }
  const clean = val.replace(/(\.jpg|\.png)+$/i, '').replace(/[\s-]+/g, '_');
  const ext = val.toLowerCase().endsWith('.png') ? '.png' : '.jpg';
  return `https://res.cloudinary.com/melthesql/image/upload/${clean}${ext}`;
}

export function formatTenure(hireDateStr: string | null): string | null {
  if (!hireDateStr || hireDateStr.toUpperCase() === 'N/A') return null;
  const match = hireDateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  const start = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(hireDateStr);
  if (Number.isNaN(start.getTime())) return null;

  const now = new Date();
  let months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months -= 1;
  if (months < 0) return null;

  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years === 0) return `${remMonths} month${remMonths === 1 ? '' : 's'}`;
  return `${years} year${years === 1 ? '' : 's'}, ${remMonths} month${remMonths === 1 ? '' : 's'}`;
}