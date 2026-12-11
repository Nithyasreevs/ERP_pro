-- ============================================================================
-- ARROW Institute ERP — Role-Based Database Verification Queries
-- Run after applying role_owner.sql .. role_student.sql
-- ============================================================================

-- 1. Summary per database: total tables, CORE, SUPPORT, views, foreign keys
SELECT
    t.table_schema AS database_name,
    SUM(CASE WHEN t.table_type = 'BASE TABLE' THEN 1 ELSE 0 END) AS total_tables,
    SUM(CASE WHEN t.table_type = 'BASE TABLE' AND t.table_comment LIKE 'ROLE-CORE%' THEN 1 ELSE 0 END) AS core_tables,
    SUM(CASE WHEN t.table_type = 'BASE TABLE' AND t.table_comment LIKE 'ROLE-SUPPORT%' THEN 1 ELSE 0 END) AS support_tables,
    SUM(CASE WHEN t.table_type = 'VIEW' THEN 1 ELSE 0 END) AS total_views,
    COALESCE(fk.fk_count, 0) AS foreign_keys
FROM information_schema.tables t
LEFT JOIN (
    SELECT constraint_schema, COUNT(*) AS fk_count
    FROM information_schema.table_constraints
    WHERE constraint_type = 'FOREIGN KEY'
    GROUP BY constraint_schema
) fk ON fk.constraint_schema = t.table_schema
WHERE t.table_schema IN (
    'arrow_erp', 'arrow_owner', 'arrow_head',
    'arrow_admin', 'arrow_accountant', 'arrow_teacher', 'arrow_student'
)
GROUP BY t.table_schema, fk.fk_count
ORDER BY FIELD(
    t.table_schema,
    'arrow_erp', 'arrow_owner', 'arrow_head',
    'arrow_admin', 'arrow_accountant', 'arrow_teacher', 'arrow_student'
);

-- 2. Tables missing a PRIMARY KEY (must return 0 rows)
SELECT t.table_schema, t.table_name
FROM information_schema.tables t
LEFT JOIN information_schema.table_constraints tc
  ON tc.table_schema = t.table_schema
 AND tc.table_name = t.table_name
 AND tc.constraint_type = 'PRIMARY KEY'
WHERE t.table_schema IN (
    'arrow_owner', 'arrow_head', 'arrow_admin',
    'arrow_accountant', 'arrow_teacher', 'arrow_student'
)
  AND t.table_type = 'BASE TABLE'
  AND tc.constraint_name IS NULL;

-- 3. Cross-database foreign keys (must return 0 rows)
SELECT
    table_schema,
    table_name,
    constraint_name,
    column_name,
    referenced_table_schema,
    referenced_table_name
FROM information_schema.key_column_usage
WHERE table_schema IN (
    'arrow_owner', 'arrow_head', 'arrow_admin',
    'arrow_accountant', 'arrow_teacher', 'arrow_student'
)
  AND referenced_table_schema IS NOT NULL
  AND referenced_table_schema <> table_schema;

-- 4. Verify student portal privacy: erp_student_user must have ZERO base-table grants
SELECT tp.table_schema, tp.table_name, tp.privilege_type
FROM information_schema.table_privileges tp
JOIN information_schema.tables t
  ON t.table_schema = tp.table_schema AND t.table_name = tp.table_name
WHERE tp.grantee LIKE '%erp_student_user%'
  AND t.table_type = 'BASE TABLE';
