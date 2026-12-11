-- ============================================================================
-- ARROW Institute ERP - Owner-Only Master Seed Script
-- Run after 01_schema.sql on MySQL 8.0
-- ============================================================================

USE arrow_erp;
SET NAMES utf8mb4;

-- 1. Four Branches
INSERT INTO branches (code, name, city, latitude, longitude, is_active) VALUES
  ('B1', 'Vellore',  'Vellore',    12.9716000, 77.5946000, 1),
  ('B2', 'Branch B', 'Chennai',    13.0358000, 77.5970000, 1),
  ('B3', 'Branch C', 'Bengaluru',  12.9352000, 77.6245000, 1),
  ('B4', 'Branch D', 'Coimbatore', 12.9121000, 77.5600000, 1);

-- 2. Owner Account (password placeholder: replace hash via app seed/auth)
INSERT INTO users (name, email, phone, password_hash, role, is_active) VALUES
  ('Owner', 'owner@arrow.local', '9000000000', '$2b$12$ChangeMeViaBackendSeed000000000000000000000000000000', 'owner', 1);

-- 3. Courses
INSERT INTO courses (code, name, department, yearly_fee, exam_fee, kit_fee, convocation_fee, project_fee, application_fee, duration_years, universities) VALUES
  ('C1', 'BSc Catering',                      'Hotel Management', 60000.00, 3500.00, 6000.00, 4000.00, 5000.00, 1000.00, 3, 'Alagappa, Lingaya, BEST'),
  ('C2', 'Diploma in Catering',               'Hotel Management', 48000.00, 3000.00, 5000.00, 3000.00, 3500.00, 1000.00, 2, 'BSS'),
  ('C3', 'Diploma in Medical Lab Technology', 'Paramedical',      32000.00, 2500.00, 4500.00, 3000.00, 3000.00, 1000.00, 2, 'BSS'),
  ('C4', 'Diploma in Health Care Assistant',  'Paramedical',      32000.00, 2500.00, 4500.00, 3000.00, 3000.00, 1000.00, 2, 'BSS');

-- 4. Subjects
INSERT INTO subjects (course_id, year_no, code, name)
SELECT c.id, 1, v.code, v.name
FROM courses c
JOIN (
  SELECT 'C1' AS c_code, 'FP'   AS code, 'Food Production'          AS name UNION ALL
  SELECT 'C1',           'FBS',          'F&B Service'                      UNION ALL
  SELECT 'C1',           'FO',           'Front Office'                     UNION ALL
  SELECT 'C2',           'FP2',          'Food Production'                  UNION ALL
  SELECT 'C3',           'ANAT',         'Anatomy'                          UNION ALL
  SELECT 'C3',           'PHYS',         'Physiology'                       UNION ALL
  SELECT 'C3',           'BIO',          'Clinical Biochemistry'            UNION ALL
  SELECT 'C4',           'IVT',          'IV Therapy'                       UNION ALL
  SELECT 'C4',           'PC',           'Patient Care'                     UNION ALL
  SELECT 'C4',           'RAD',          'Radiographic Positioning'
) v ON v.c_code = c.code;

-- 5. SOP Rules
INSERT INTO sop_rules (code, name, fine_amount, is_active) VALUES
  ('r_class', 'Class status not updated within 24 hours of its date',            200.00, 1),
  ('r_att',   'Class marked Done without attendance entered',                    100.00, 1),
  ('r_task',  'Assigned task overdue by more than 3 days',                        50.00, 1),
  ('r_prac',  'Practicals past their due date and not updated with photo proof', 300.00, 1),
  ('r_asg',   'Weekly assignment plan not updated for the previous week',        100.00, 1),
  ('r_gps',   'Marketing staff: no GPS check-in by 11:00 AM on a working day',   100.00, 1);

-- 6. Owner Policy Settings & Message Templates
INSERT INTO settings (setting_key, setting_value, description) VALUES
  ('head_limit',       CAST('10000' AS JSON), 'Branch head approval limit (INR); above requires Owner'),
  ('fine_cap_pct',     CAST('5' AS JSON),     'Monthly SOP fine cap (% of salary)'),
  ('dispute_hours',    CAST('24' AS JSON),    'Hours allowed to dispute/resolve a fine'),
  ('pf_pct',           CAST('12' AS JSON),    'PF deduction percentage'),
  ('pf_ceiling',       CAST('15000' AS JSON), 'PF wage ceiling (INR)'),
  ('paid_leaves',      CAST('12' AS JSON),    'Paid casual leaves allowed per year'),
  ('work_days',        CAST('26' AS JSON),    'Working days per month for LOP calculation'),
  ('increment_tiers',  CAST('[{"min":85,"pct":10},{"min":70,"pct":7},{"min":55,"pct":4},{"min":0,"pct":0}]' AS JSON), 'KPI increment tiers'),
  ('incentive_rules',  CAST('{"top":10,"mid":5,"perAdmission":1000,"bonus":2000}' AS JSON), 'Monthly incentive percentages and marketing rates'),
  ('message_templates', JSON_OBJECT(
    'payment',  'Dear {name}, we have received {amt} on {date} towards your {cat} for {course} (Bill {rcpt}). Balance due: {bal}. Thank you. – {branch}',
    'reminder', 'Dear {name}, {amt} towards your {cat} for {course} was due on {date}. Please pay at the accounts office at the earliest. – {branch}',
    'fine',     'SOP notice: a fine of {amt} has been proposed for "{reason}". If this is a mistake, dispute it in the app within 24 hours. – {branch}'
  ), 'Message outbox templates');

-- 7. Default Monthly Budgets per Branch
INSERT INTO budgets (branch_id, period_ym, category, budget_amount)
SELECT b.id, 'DEFAULT', c.cat, c.amt
FROM branches b
CROSS JOIN (
  SELECT 'Salary' AS cat, 250000.00 AS amt UNION ALL
  SELECT 'Refreshment', 6000.00 UNION ALL
  SELECT 'Transport', 8000.00 UNION ALL
  SELECT 'Maintenance', 12000.00 UNION ALL
  SELECT 'Practical', 30000.00 UNION ALL
  SELECT 'Marketing', 25000.00 UNION ALL
  SELECT 'Phone bill', 4000.00 UNION ALL
  SELECT 'Electric bill', 14000.00 UNION ALL
  SELECT 'Purchase', 15000.00 UNION ALL
  SELECT 'Others', 8000.00
) c;
