import { runTidbQuery } from '../lib/tidbProxy';

export interface UnifiedSearchRow {
  entity_type: 'Acronym' | 'Node' | 'Vehicle' | 'DSP' | 'Leadership' | 'Employee';
  identifier: string | null;
  title: string | null;
  preview_details: string | null;
  details: string | null;
  image_url: string | null;
  email: string | null;
  has_profile: number | boolean | null;
}

export function buildUnifiedSearchStatement(rawInput: string): string {
  const searchTerm = rawInput.trim().replace(/'/g, "''");
  const upperTerm = searchTerm.toUpperCase();

  if (searchTerm.length < 2) {
    return "SELECT CAST(NULL AS CHAR) AS entity_type, CAST(NULL AS CHAR) AS identifier, CAST(NULL AS CHAR) AS title, CAST(NULL AS CHAR) AS preview_details, CAST(NULL AS CHAR) AS details, CAST(NULL AS CHAR) AS image_url, CAST(NULL AS CHAR) AS email, 0 AS has_profile WHERE 1=0;";
  }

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
      CONVERT(IFNULL(e.PhotoURL, 'placeholder_employee.jpg') USING utf8mb4) AS image_url,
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
      CONVERT(IFNULL(e.PhotoURL, 'placeholder_employee.jpg') USING utf8mb4) AS image_url,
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
  `;
}

export async function runUnifiedSearch(rawInput: string): Promise<UnifiedSearchRow[]> {
  const statement = buildUnifiedSearchStatement(rawInput);
  if (statement.endsWith('WHERE 1=0;')) {
    return [];
  }
  return runTidbQuery<UnifiedSearchRow>(statement);
}