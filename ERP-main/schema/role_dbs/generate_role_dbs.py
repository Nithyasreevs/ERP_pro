#!/usr/bin/env python3
"""
ARROW Institute ERP — Role-Based Database Generator
===================================================
Reads the single source-of-truth master database (`arrow_erp`) from a live
MySQL 8 server via `information_schema` and `SHOW CREATE TABLE`, then derives
6 role-specific databases for design review & Workbench EER inspection:

  - arrow_owner
  - arrow_head
  - arrow_admin
  - arrow_accountant
  - arrow_teacher
  - arrow_student

Usage:
  MYSQL_PWD=asd python generate_role_dbs.py

Environment variables (optional):
  MYSQL_BIN   Path to mysql client binary
  DB_HOST     MySQL host (default: localhost)
  DB_PORT     MySQL port (default: 3306)
  DB_USER     MySQL user (default: root)
  MYSQL_PWD   MySQL password (default: asd)
  MASTER_DB   Source schema name (default: arrow_erp)
"""

from __future__ import annotations

import os
import re
import shutil
import subprocess
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent
MASTER_DB = os.environ.get("MASTER_DB", "arrow_erp")
DB_HOST = os.environ.get("DB_HOST", "localhost")
DB_PORT = os.environ.get("DB_PORT", "3306")
DB_USER = os.environ.get("DB_USER", "root")
DB_PASSWORD = os.environ.get("MYSQL_PWD", "asd")


def find_mysql_bin() -> str:
    env_bin = os.environ.get("MYSQL_BIN")
    if env_bin and Path(env_bin).exists():
        return env_bin
    which_bin = shutil.which("mysql")
    if which_bin:
        return which_bin
    win_default = Path(r"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe")
    if win_default.exists():
        return str(win_default)
    raise FileNotFoundError("Could not locate mysql CLI. Set MYSQL_BIN env var.")


MYSQL_BIN = find_mysql_bin()


def run_mysql_query(sql: str, database: str | None = None) -> str:
    env = os.environ.copy()
    env["MYSQL_PWD"] = DB_PASSWORD
    cmd = [
        MYSQL_BIN,
        "-h",
        DB_HOST,
        "-P",
        DB_PORT,
        "-u",
        DB_USER,
        "--default-character-set=utf8mb4",
        "--batch",
        "--raw",
        "--skip-column-names",
    ]
    if database:
        cmd.append(database)
    proc = subprocess.run(
        cmd,
        input=sql,
        text=True,
        encoding="utf-8",
        capture_output=True,
        env=env,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"MySQL query failed ({proc.returncode}): {proc.stderr.strip()}")
    return proc.stdout


def get_master_tables() -> list[str]:
    out = run_mysql_query(
        f"""
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = '{MASTER_DB}' AND table_type = 'BASE TABLE'
        ORDER BY table_name;
        """
    )
    return [line.strip() for line in out.splitlines() if line.strip()]


def get_master_fks() -> dict[str, set[str]]:
    out = run_mysql_query(
        f"""
        SELECT table_name, referenced_table_name
        FROM information_schema.key_column_usage
        WHERE table_schema = '{MASTER_DB}' AND referenced_table_name IS NOT NULL;
        """
    )
    fks: dict[str, set[str]] = {}
    for line in out.splitlines():
        if not line.strip():
            continue
        t, ref = line.split("\t")
        fks.setdefault(t, set()).add(ref)
    return fks


def get_table_columns(table: str) -> list[str]:
    out = run_mysql_query(
        f"""
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = '{MASTER_DB}' AND table_name = '{table}'
        ORDER BY ordinal_position;
        """
    )
    return [line.strip() for line in out.splitlines() if line.strip()]


def get_show_create_table(table: str) -> str:
    out = run_mysql_query(f"SHOW CREATE TABLE `{MASTER_DB}`.`{table}`;")
    # Format: table_name \t CREATE TABLE ...
    parts = out.split("\t", 1)
    if len(parts) != 2:
        raise RuntimeError(f"Unexpected SHOW CREATE TABLE output for {table}: {out}")
    return parts[1].strip()


# ---------------------------------------------------------------------------
# Role definitions (NAVS + 05_module_coverage.md + Student Portal spec)
# ---------------------------------------------------------------------------
ROLE_CONFIGS = [
    {
        "role": "owner",
        "db_name": "arrow_owner",
        "file_name": "role_owner.sql",
        "title": "Owner (All Branches)",
        "branch_scoped_views": False,
        "own_views": False,
        "core_tables": "__ALL__",
    },
    {
        "role": "head",
        "db_name": "arrow_head",
        "file_name": "role_head.sql",
        "title": "Branch Head (One Branch)",
        "branch_scoped_views": True,
        "own_views": False,
        "core_tables": [
            "users", "user_sessions", "attachments", "audit_logs", "approval_actions", "message_outbox",
            "students", "admission_applications", "student_enrollments", "student_documents",
            "student_id_cards", "student_queries", "placement_partners", "placements",
            "student_fee_plans", "fee_payments", "bank_deposits", "expenses", "budgets",
            "branch_rent_payments", "payroll_runs", "payslips",
            "classes", "class_attendance", "syllabus_topics", "syllabus_completions",
            "practical_items", "practical_schedules", "assignments", "exams",
            "exam_checklist_items", "exam_hall_tickets", "assessments", "assessment_scores",
            "academic_calendar_events",
            "leads", "lead_followups", "field_gps_points", "field_visit_logs",
            "field_visit_students", "school_visits", "tele_call_logs", "distribution_logs",
            "referrals", "marketing_targets",
            "inventory_items", "building_approvals", "maintenance_requests", "purchase_requirements",
            "staff", "staff_subject_assignments", "staff_attendance", "leave_balances",
            "leave_requests", "tasks", "staff_requests", "issues", "fines",
            "kpi_scores", "kpi_score_details", "staff_decisions",
        ],
    },
    {
        "role": "admin",
        "db_name": "arrow_admin",
        "file_name": "role_admin.sql",
        "title": "Admin Office & Marketing Field (One Branch / Own Records)",
        "branch_scoped_views": True,
        "own_views": True,
        "core_tables": [
            "users", "user_sessions", "attachments", "audit_logs", "message_outbox",
            "students", "admission_applications", "student_documents", "student_enrollments",
            "student_id_cards", "student_queries",
            "leads", "lead_followups", "field_gps_points", "field_visit_logs",
            "field_visit_students", "school_visits", "tele_call_logs", "distribution_logs",
            "referrals", "marketing_targets",
            "exams", "exam_checklist_items", "exam_hall_tickets", "academic_calendar_events",
            "classes", "practical_schedules", "assignments",
            "issues", "tasks", "leave_requests", "leave_balances", "staff_requests",
            "fines", "kpi_scores", "kpi_score_details", "payslips", "payroll_runs",
        ],
    },
    {
        "role": "accountant",
        "db_name": "arrow_accountant",
        "file_name": "role_accountant.sql",
        "title": "Accountant (One Branch / Own Records)",
        "branch_scoped_views": True,
        "own_views": True,
        "core_tables": [
            "users", "user_sessions", "attachments", "audit_logs", "message_outbox",
            "document_sequences",
            "fee_payments", "student_fee_plans", "bank_deposits", "expenses", "budgets",
            "branch_rent_payments",
            "students", "admission_applications", "student_documents", "student_id_cards",
            "staff_attendance", "tasks", "leave_requests", "leave_balances",
            "kpi_scores", "kpi_score_details", "staff_requests", "payslips", "payroll_runs",
        ],
    },
    {
        "role": "teacher",
        "db_name": "arrow_teacher",
        "file_name": "role_teacher.sql",
        "title": "Teaching Staff (Own Classes & Records)",
        "branch_scoped_views": True,
        "own_views": True,
        "core_tables": [
            "users", "user_sessions", "attachments", "audit_logs",
            "classes", "class_attendance", "staff_subject_assignments", "tasks",
            "academic_calendar_events",
            "syllabus_completions", "syllabus_topics", "practical_schedules", "practical_items",
            "assignments", "assessments", "assessment_scores", "exams",
            "leads", "lead_followups", "referrals", "field_gps_points",
            "field_visit_logs", "field_visit_students",
            "kpi_scores", "kpi_score_details", "leave_requests", "leave_balances",
            "staff_requests", "fines", "payslips", "payroll_runs", "staff_attendance",
        ],
    },
    {
        "role": "student",
        "db_name": "arrow_student",
        "file_name": "role_student.sql",
        "title": "Student Portal (Own Records Only)",
        "branch_scoped_views": False,
        "own_views": True,
        "core_tables": [
            "students", "student_fee_plans", "fee_payments", "class_attendance",
            "classes", "exam_hall_tickets", "exams", "assessments",
            "assessment_scores", "student_id_cards", "student_queries", "placements",
        ],
    },
]

# Master views from 09_views and the base tables they require
MASTER_VIEWS = [
    (
        "v_student_fee_balance",
        {"students", "student_fee_plans", "fee_payments"},
        """CREATE OR REPLACE VIEW v_student_fee_balance AS
SELECT s.id AS student_id, s.student_code, s.name AS student_name, s.branch_id, s.course_id,
       COALESCE(d.due,0) AS total_due, COALESCE(p.paid,0) AS total_paid, COALESCE(d.due,0)-COALESCE(p.paid,0) AS balance
FROM students s
LEFT JOIN (SELECT student_id, SUM(amount_due-concession) due FROM student_fee_plans GROUP BY student_id) d ON d.student_id=s.id
LEFT JOIN (SELECT student_id, SUM(amount) paid FROM fee_payments WHERE status='Verified' GROUP BY student_id) p ON p.student_id=s.id
WHERE s.deleted_at IS NULL;""",
    ),
    (
        "v_branch_collection_daily",
        {"fee_payments"},
        """CREATE OR REPLACE VIEW v_branch_collection_daily AS
SELECT branch_id, paid_on AS collection_date, SUM(amount) AS total_collected, COUNT(*) AS receipts
FROM fee_payments WHERE status='Verified' GROUP BY branch_id, paid_on;""",
    ),
    (
        "v_expense_pending_approvals",
        {"expenses", "expense_categories"},
        """CREATE OR REPLACE VIEW v_expense_pending_approvals AS
SELECT e.*, c.name AS category_name FROM expenses e JOIN expense_categories c ON c.id=e.category_id WHERE e.status='Pending';""",
    ),
    (
        "v_staff_attendance_month",
        {"staff_attendance"},
        """CREATE OR REPLACE VIEW v_staff_attendance_month AS
SELECT staff_id, DATE_FORMAT(attendance_date,'%Y-%m') AS period_ym,
       SUM(status='Present') AS present_days, SUM(status='Half day') AS half_days, SUM(status='Absent') AS absent_days, SUM(status='Leave') AS leave_days
FROM staff_attendance GROUP BY staff_id, DATE_FORMAT(attendance_date,'%Y-%m');""",
    ),
    (
        "v_lead_funnel",
        {"leads"},
        """CREATE OR REPLACE VIEW v_lead_funnel AS
SELECT branch_id, status, COUNT(*) AS leads FROM leads GROUP BY branch_id, status;""",
    ),
    (
        "v_fines_pending",
        {"fines", "staff"},
        """CREATE OR REPLACE VIEW v_fines_pending AS
SELECT f.*, st.name AS staff_name FROM fines f JOIN staff st ON st.id=f.staff_id WHERE f.status IN ('Proposed','Disputed');""",
    ),
]


def compute_closure(core: set[str], fks: dict[str, set[str]]) -> tuple[set[str], set[str]]:
    included = set(core)
    changed = True
    while changed:
        changed = False
        for tbl in list(included):
            for parent in fks.get(tbl, set()):
                if parent not in included:
                    included.add(parent)
                    changed = True
    support = included - core
    return included, support


def topological_order(tables: set[str], fks: dict[str, set[str]]) -> list[str]:
    """Order parent tables before child tables; break mutual cycles deterministically."""
    remaining = set(tables)
    ordered: list[str] = []
    deps = {t: (fks.get(t, set()) & tables) - {t} for t in tables}

    while remaining:
        ready = sorted(t for t in remaining if not (deps[t] & remaining))
        if ready:
            for t in ready:
                ordered.append(t)
                remaining.remove(t)
        else:
            # Break cycle deterministically (prefer tables with fewer unresolved parents)
            pick = min(sorted(remaining), key=lambda t: (len(deps[t] & remaining), t))
            ordered.append(pick)
            remaining.remove(pick)
    return ordered


def inject_comment(create_sql: str, comment_text: str) -> str:
    # Remove redundant column-level ` COLLATE utf8mb4_unicode_ci` (preserves table-level `COLLATE=utf8mb4_unicode_ci`)
    cleaned = re.sub(r" COLLATE utf8mb4_unicode_ci\b", "", create_sql.rstrip(";"))
    # Strip any existing COMMENT='...' on the table options line
    cleaned = re.sub(r"\s+COMMENT='(?:[^'\\]|\\.)*'", "", cleaned)
    escaped = comment_text.replace("'", "''")
    return f"{cleaned} COMMENT='{escaped}';"


def build_session_functions(role: str) -> list[str]:
    stmts = []
    if role in ("head", "admin", "accountant", "teacher"):
        stmts.append(
            "CREATE FUNCTION fn_erp_branch_id() RETURNS BIGINT UNSIGNED NO SQL SQL SECURITY INVOKER RETURN @erp_branch_id;"
        )
    if role in ("admin", "accountant", "teacher"):
        stmts.append(
            "CREATE FUNCTION fn_erp_staff_id() RETURNS BIGINT UNSIGNED NO SQL SQL SECURITY INVOKER RETURN @erp_staff_id;"
        )
    if role == "student":
        stmts.append(
            "CREATE FUNCTION fn_erp_student_id() RETURNS BIGINT UNSIGNED NO SQL SQL SECURITY INVOKER RETURN @erp_student_id;"
        )
    return stmts


def build_own_views(role: str, included: set[str]) -> list[str]:
    views: list[str] = []
    if role in ("admin", "accountant", "teacher"):
        staff_views = [
            (
                "v_my_profile",
                {"staff", "branches", "departments", "designations"},
                """CREATE OR REPLACE VIEW v_my_profile AS
SELECT s.id AS staff_id, s.employee_code, s.name, s.phone, s.email, s.dob, s.gender, s.address,
       b.name AS branch_name, d.name AS department_name, dg.name AS designation_name,
       s.is_marketing, s.joined_on, s.monthly_admission_target, s.status
FROM staff s
JOIN branches b ON b.id = s.branch_id
JOIN departments d ON d.id = s.department_id
JOIN designations dg ON dg.id = s.designation_id
WHERE s.id = fn_erp_staff_id() AND s.deleted_at IS NULL;""",
            ),
            (
                "v_my_tasks",
                {"tasks"},
                """CREATE OR REPLACE VIEW v_my_tasks AS
SELECT * FROM tasks WHERE staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_leave_requests",
                {"leave_requests", "leave_types"},
                """CREATE OR REPLACE VIEW v_my_leave_requests AS
SELECT lr.*, lt.name AS leave_type_name
FROM leave_requests lr
JOIN leave_types lt ON lt.id = lr.leave_type_id
WHERE lr.staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_leave_balances",
                {"leave_balances", "leave_types"},
                """CREATE OR REPLACE VIEW v_my_leave_balances AS
SELECT lb.*, lt.name AS leave_type_name, (lb.allotted - lb.used) AS remaining
FROM leave_balances lb
JOIN leave_types lt ON lt.id = lb.leave_type_id
WHERE lb.staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_requests",
                {"staff_requests"},
                """CREATE OR REPLACE VIEW v_my_requests AS
SELECT * FROM staff_requests WHERE staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_kpi",
                {"kpi_scores"},
                """CREATE OR REPLACE VIEW v_my_kpi AS
SELECT * FROM kpi_scores WHERE staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_salary",
                {"payslips", "payroll_runs"},
                """CREATE OR REPLACE VIEW v_my_salary AS
SELECT pr.period_ym, pr.paid_on, p.*
FROM payslips p
JOIN payroll_runs pr ON pr.id = p.payroll_run_id
WHERE p.staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_attendance",
                {"staff_attendance"},
                """CREATE OR REPLACE VIEW v_my_attendance AS
SELECT * FROM staff_attendance WHERE staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_fines",
                {"fines"},
                """CREATE OR REPLACE VIEW v_my_fines AS
SELECT * FROM fines WHERE staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_classes",
                {"classes", "courses", "subjects"},
                """CREATE OR REPLACE VIEW v_my_classes AS
SELECT c.*, co.name AS course_name, sub.name AS subject_name
FROM classes c
JOIN courses co ON co.id = c.course_id
JOIN subjects sub ON sub.id = c.subject_id
WHERE c.teacher_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_subjects",
                {"staff_subject_assignments", "courses", "subjects"},
                """CREATE OR REPLACE VIEW v_my_subjects AS
SELECT ssa.*, co.name AS course_name, sub.name AS subject_name
FROM staff_subject_assignments ssa
JOIN courses co ON co.id = ssa.course_id
JOIN subjects sub ON sub.id = ssa.subject_id
WHERE ssa.staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_assignments",
                {"assignments", "subjects"},
                """CREATE OR REPLACE VIEW v_my_assignments AS
SELECT a.*, sub.name AS subject_name
FROM assignments a
JOIN subjects sub ON sub.id = a.subject_id
WHERE a.teacher_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_practicals",
                {"practical_schedules", "practical_items"},
                """CREATE OR REPLACE VIEW v_my_practicals AS
SELECT ps.*, pi.name AS practical_name
FROM practical_schedules ps
JOIN practical_items pi ON pi.id = ps.practical_item_id
WHERE ps.teacher_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_syllabus",
                {"syllabus_completions", "syllabus_topics"},
                """CREATE OR REPLACE VIEW v_my_syllabus AS
SELECT sc.*, st.title AS topic_title, st.unit_no
FROM syllabus_completions sc
JOIN syllabus_topics st ON st.id = sc.topic_id
WHERE sc.teacher_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_leads",
                {"leads"},
                """CREATE OR REPLACE VIEW v_my_leads AS
SELECT * FROM leads WHERE assigned_staff_id = fn_erp_staff_id();""",
            ),
            (
                "v_my_field_gps",
                {"field_gps_points"},
                """CREATE OR REPLACE VIEW v_my_field_gps AS
SELECT * FROM field_gps_points WHERE staff_id = fn_erp_staff_id();""",
            ),
        ]
        for vname, deps, vsql in staff_views:
            if deps <= included:
                views.append(vsql)

    elif role == "student":
        student_views = [
            """CREATE OR REPLACE VIEW v_my_profile AS
SELECT s.id AS student_id, s.student_code, s.admission_no, s.name, s.dob, s.gender,
       s.phone, s.email, s.parent_name, s.parent_phone, s.address,
       b.code AS branch_code, b.name AS branch_name,
       c.code AS course_code, c.name AS course_name,
       u.name AS university_name,
       s.current_year, s.from_semester, s.admission_date, s.status
FROM students s
JOIN branches b ON b.id = s.branch_id
JOIN courses c ON c.id = s.course_id
LEFT JOIN universities u ON u.id = s.university_id
WHERE s.id = fn_erp_student_id() AND s.deleted_at IS NULL;""",
            """CREATE OR REPLACE VIEW v_my_fees AS
SELECT sfp.id AS fee_plan_id, sfp.student_id, ft.code AS fee_code, ft.name AS fee_type,
       sfp.semester_no, sfp.amount_due, sfp.concession,
       (sfp.amount_due - sfp.concession) AS net_due, sfp.due_date,
       COALESCE(paid_tbl.paid_amount, 0) AS paid_amount,
       ((sfp.amount_due - sfp.concession) - COALESCE(paid_tbl.paid_amount, 0)) AS balance_amount
FROM student_fee_plans sfp
JOIN fee_types ft ON ft.id = sfp.fee_type_id
LEFT JOIN (
    SELECT student_id, fee_type_id, semester_no, SUM(amount) AS paid_amount
    FROM fee_payments
    WHERE status = 'Verified'
    GROUP BY student_id, fee_type_id, semester_no
) paid_tbl
  ON paid_tbl.student_id = sfp.student_id
 AND paid_tbl.fee_type_id = sfp.fee_type_id
 AND (paid_tbl.semester_no <=> sfp.semester_no)
WHERE sfp.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_fee_receipts AS
SELECT fp.id AS payment_id, fp.receipt_no, fp.paid_on, ft.name AS fee_type,
       fp.semester_no, fp.instalment_no, fp.amount, pm.name AS payment_mode,
       fp.reference_no, fp.status, fp.rejection_note
FROM fee_payments fp
JOIN fee_types ft ON ft.id = fp.fee_type_id
JOIN payment_modes pm ON pm.id = fp.payment_mode_id
WHERE fp.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_attendance AS
SELECT ca.id AS attendance_id, cl.class_date, cl.start_time, cl.class_type,
       sub.name AS subject_name, cl.topic, st.name AS teacher_name, ca.status
FROM class_attendance ca
JOIN classes cl ON cl.id = ca.class_id
JOIN subjects sub ON sub.id = cl.subject_id
JOIN staff st ON st.id = cl.teacher_id
WHERE ca.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_timetable AS
SELECT cl.id AS class_id, cl.class_date, cl.start_time, cl.year_no, cl.class_type,
       sub.name AS subject_name, cl.topic, st.name AS teacher_name, cl.status
FROM classes cl
JOIN students s ON s.branch_id = cl.branch_id AND s.course_id = cl.course_id AND s.current_year = cl.year_no
JOIN subjects sub ON sub.id = cl.subject_id
JOIN staff st ON st.id = cl.teacher_id
WHERE s.id = fn_erp_student_id() AND s.deleted_at IS NULL;""",
            """CREATE OR REPLACE VIEW v_my_hall_tickets AS
SELECT ht.id AS hall_ticket_id, ht.hall_ticket_no, ht.status, ht.issued_on,
       e.title AS exam_title, e.kind AS exam_kind, e.exam_date, e.status AS exam_status
FROM exam_hall_tickets ht
JOIN exams e ON e.id = ht.exam_id
WHERE ht.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_results AS
SELECT sc.id AS score_id, e.title AS exam_title, e.kind AS exam_kind, e.exam_date,
       sub.name AS subject_name, a.max_marks, a.pass_marks, sc.marks, sc.is_absent
FROM assessment_scores sc
JOIN assessments a ON a.id = sc.assessment_id
JOIN exams e ON e.id = a.exam_id
JOIN subjects sub ON sub.id = a.subject_id
WHERE sc.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_id_card AS
SELECT ic.id AS card_id, ic.card_no, ic.issued_on, ic.valid_till, ic.printed_on, ic.status,
       s.student_code, s.name AS student_name, b.name AS branch_name, c.name AS course_name
FROM student_id_cards ic
JOIN students s ON s.id = ic.student_id
JOIN branches b ON b.id = s.branch_id
JOIN courses c ON c.id = s.course_id
WHERE ic.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_queries AS
SELECT q.id AS query_id, q.subject, q.details, q.status, q.reply, q.replied_at, q.created_at
FROM student_queries q
WHERE q.student_id = fn_erp_student_id();""",
            """CREATE OR REPLACE VIEW v_my_placements AS
SELECT p.id AS placement_id, p.kind, COALESCE(pp.name, p.company_name) AS company_name,
       p.role_title, p.start_date, p.end_date, p.stipend_or_package, p.status, p.notes
FROM placements p
LEFT JOIN placement_partners pp ON pp.id = p.partner_id
WHERE p.student_id = fn_erp_student_id();""",
        ]
        views.extend(student_views)

    return views


def build_student_query_procedure() -> str:
    return """DELIMITER //
CREATE PROCEDURE sp_submit_my_query(IN p_subject VARCHAR(200), IN p_details TEXT)
SQL SECURITY DEFINER
BEGIN
    DECLARE v_branch_id BIGINT UNSIGNED;
    IF @erp_student_id IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '@erp_student_id session variable is not set';
    END IF;
    SELECT branch_id INTO v_branch_id FROM students WHERE id = @erp_student_id AND deleted_at IS NULL;
    IF v_branch_id IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Student record not found';
    END IF;
    INSERT INTO student_queries (branch_id, student_id, subject, details, status)
    VALUES (v_branch_id, @erp_student_id, p_subject, p_details, 'Open');
END//
DELIMITER ;"""


def write_security_grants(grant_meta: dict[str, dict[str, object]]) -> None:
    lines = [
        "-- ============================================================================",
        "-- ARROW Institute ERP — Role-Based MySQL Users & Least-Privilege Grants",
        "-- ============================================================================",
        "-- WHY PRODUCTION USES ONE DATABASE (`arrow_erp`) INSTEAD OF 6 DATABASES:",
        "--   1. Single source of truth: avoids duplicating 91 tables or letting schemas drift.",
        "--   2. Cross-role workflows stay atomic: an Accountant records a payment, a Branch",
        "--      Head verifies it, and a Student views the receipt in real time on the same",
        "--      live rows with foreign-key integrity and transactions.",
        "--   3. These 6 role databases (`arrow_owner`, `arrow_head`, `arrow_admin`,",
        "--      `arrow_accountant`, `arrow_teacher`, `arrow_student`) exist for schema design",
        "--      review and clean per-role ER diagrams in MySQL Workbench.",
        "--   4. In production, apply the exact same table/view/procedure GRANTs below",
        "--      directly against `arrow_erp` instead of separate role schemas.",
        "--",
        "-- IMPORTANT: Replace all `<CHANGE_ME_*>` placeholder passwords before running",
        "-- in any shared or production environment.",
        "-- ============================================================================",
        "",
        "CREATE USER IF NOT EXISTS 'erp_owner_user'@'%'      IDENTIFIED BY 'CHANGE_ME_Owner@2026';",
        "CREATE USER IF NOT EXISTS 'erp_head_user'@'%'       IDENTIFIED BY 'CHANGE_ME_Head@2026';",
        "CREATE USER IF NOT EXISTS 'erp_admin_user'@'%'      IDENTIFIED BY 'CHANGE_ME_Admin@2026';",
        "CREATE USER IF NOT EXISTS 'erp_accountant_user'@'%' IDENTIFIED BY 'CHANGE_ME_Accountant@2026';",
        "CREATE USER IF NOT EXISTS 'erp_teacher_user'@'%'    IDENTIFIED BY 'CHANGE_ME_Teacher@2026';",
        "CREATE USER IF NOT EXISTS 'erp_student_user'@'%'    IDENTIFIED BY 'CHANGE_ME_Student@2026';",
        "",
        "REVOKE ALL PRIVILEGES, GRANT OPTION FROM",
        "  'erp_owner_user'@'%', 'erp_head_user'@'%', 'erp_admin_user'@'%',",
        "  'erp_accountant_user'@'%', 'erp_teacher_user'@'%', 'erp_student_user'@'%';",
        "",
    ]

    user_map = {
        "owner": "'erp_owner_user'@'%'",
        "head": "'erp_head_user'@'%'",
        "admin": "'erp_admin_user'@'%'",
        "accountant": "'erp_accountant_user'@'%'",
        "teacher": "'erp_teacher_user'@'%'",
        "student": "'erp_student_user'@'%'",
    }

    # 1. Owner: full DML on arrow_owner
    owner_db = grant_meta["owner"]["db_name"]
    lines.extend([
        f"-- 1. OWNER ({owner_db}): Full DML across all branches",
        f"GRANT SELECT, INSERT, UPDATE, DELETE, EXECUTE ON `{owner_db}`.* TO {user_map['owner']};",
        "",
    ])

    # 2. Head: DML + approvals on CORE, SELECT on SUPPORT, SELECT on views, EXECUTE on helper funcs
    head_meta = grant_meta["head"]
    head_db = head_meta["db_name"]
    lines.append(f"-- 2. BRANCH HEAD ({head_db}): Full DML on CORE, SELECT on SUPPORT + views")
    for tbl in head_meta["core"]:
        lines.append(f"GRANT SELECT, INSERT, UPDATE, DELETE ON `{head_db}`.`{tbl}` TO {user_map['head']};")
    for tbl in head_meta["support"]:
        lines.append(f"GRANT SELECT ON `{head_db}`.`{tbl}` TO {user_map['head']};")
    for vw in head_meta["views"]:
        lines.append(f"GRANT SELECT ON `{head_db}`.`{vw}` TO {user_map['head']};")
    for fn in head_meta["funcs"]:
        lines.append(f"GRANT EXECUTE ON FUNCTION `{head_db}`.`{fn}` TO {user_map['head']};")
    lines.append("")

    # 3-5. Admin, Accountant, Teacher: SELECT/INSERT/UPDATE on CORE, SELECT on SUPPORT, NO DELETE
    for role_idx, role in enumerate(("admin", "accountant", "teacher"), 3):
        rm = grant_meta[role]
        rdb = rm["db_name"]
        lines.append(f"-- {role_idx}. {role.upper()} ({rdb}): SELECT/INSERT/UPDATE on CORE, SELECT on SUPPORT (NO DELETE)")
        for tbl in rm["core"]:
            lines.append(f"GRANT SELECT, INSERT, UPDATE ON `{rdb}`.`{tbl}` TO {user_map[role]};")
        for tbl in rm["support"]:
            lines.append(f"GRANT SELECT ON `{rdb}`.`{tbl}` TO {user_map[role]};")
        for vw in rm["views"]:
            lines.append(f"GRANT SELECT ON `{rdb}`.`{vw}` TO {user_map[role]};")
        for fn in rm["funcs"]:
            lines.append(f"GRANT EXECUTE ON FUNCTION `{rdb}`.`{fn}` TO {user_map[role]};")
        lines.append("")

    # 6. Student: NO direct table access; SELECT on v_my_* views + EXECUTE on sp_submit_my_query
    stu_meta = grant_meta["student"]
    stu_db = stu_meta["db_name"]
    lines.append(f"-- 6. STUDENT ({stu_db}): Views only (zero direct table access) + query procedure")
    for vw in stu_meta["views"]:
        if vw.startswith("v_my_"):
            lines.append(f"GRANT SELECT ON `{stu_db}`.`{vw}` TO {user_map['student']};")
    for fn in stu_meta["funcs"]:
        lines.append(f"GRANT EXECUTE ON FUNCTION `{stu_db}`.`{fn}` TO {user_map['student']};")
    lines.append(f"GRANT EXECUTE ON PROCEDURE `{stu_db}`.`sp_submit_my_query` TO {user_map['student']};")
    lines.extend(["", "FLUSH PRIVILEGES;", ""])

    (OUT_DIR / "security_grants.sql").write_text("\n".join(lines), encoding="utf-8")
    print("Wrote security_grants.sql")


def main() -> None:
    master_tables = get_master_tables()
    master_set = set(master_tables)
    fks = get_master_fks()
    table_cols = {t: get_table_columns(t) for t in master_tables}
    create_sqls = {t: get_show_create_table(t) for t in master_tables}

    matrix: dict[str, dict[str, str]] = {t: {} for t in master_tables}
    grant_meta: dict[str, dict[str, object]] = {}

    for cfg in ROLE_CONFIGS:
        role = cfg["role"]
        db_name = cfg["db_name"]
        raw_core = master_tables if cfg["core_tables"] == "__ALL__" else cfg["core_tables"]
        core_set = set(raw_core)
        unknown = core_set - master_set
        if unknown:
            raise ValueError(f"Unknown core tables for {role}: {sorted(unknown)}")

        included, support = compute_closure(core_set, fks)
        ordered = topological_order(included, fks)

        for t in master_tables:
            if t in core_set:
                matrix[t][role] = "CORE"
            elif t in support:
                matrix[t][role] = "SUPPORT"
            else:
                matrix[t][role] = ""

        lines: list[str] = [
            f"-- ARROW Institute ERP — Role Database: {db_name}",
            f"-- Role: {cfg['title']}",
            f"-- Derived automatically from `{MASTER_DB}` by generate_role_dbs.py. Do not edit by hand.",
            f"-- Tables: {len(included)} total ({len(core_set)} CORE, {len(support)} SUPPORT)",
            "",
            f"DROP DATABASE IF EXISTS `{db_name}`;",
            f"CREATE DATABASE `{db_name}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;",
            f"USE `{db_name}`;",
            "",
            "SET NAMES utf8mb4;",
            "SET FOREIGN_KEY_CHECKS = 0;",
            "",
        ]

        for tbl in ordered:
            comment = "ROLE-CORE" if tbl in core_set else "ROLE-SUPPORT (parent, read-only)"
            lines.append(f"-- {comment}")
            lines.append(inject_comment(create_sqls[tbl], comment))
            lines.append("")

        lines.append("SET FOREIGN_KEY_CHECKS = 1;")
        lines.append("")

        # Helper functions for session-scoped views
        funcs = build_session_functions(role)
        if funcs:
            lines.append("-- Session context helper functions (@erp_branch_id / @erp_staff_id / @erp_student_id)")
            lines.extend(funcs)
            lines.append("")

        # Relevant master views (where all referenced base tables exist)
        rel_views = [vsql for _, deps, vsql in MASTER_VIEWS if deps <= included]
        if rel_views:
            lines.append("-- Relevant master views")
            lines.extend(rel_views)
            lines.append("")

        # Branch-scoped views (Rule 6)
        if cfg["branch_scoped_views"]:
            branch_tables = [t for t in ordered if "branch_id" in table_cols[t]]
            if branch_tables:
                lines.append("-- Branch-scoped views (filtered by @erp_branch_id)")
                for tbl in branch_tables:
                    lines.append(
                        f"CREATE OR REPLACE VIEW `v_branch_{tbl}` AS SELECT * FROM `{tbl}` WHERE `branch_id` = fn_erp_branch_id();"
                    )
                lines.append("")

        # Own-records views (Rule 5 + Student views)
        if cfg["own_views"]:
            own_views = build_own_views(role, included)
            if own_views:
                lines.append("-- Own-records views")
                lines.extend(own_views)
                lines.append("")

        # Student query submission procedure (no direct table access needed for student)
        if role == "student":
            lines.append("-- Controlled INSERT path for student queries (no direct table privileges)")
            lines.append(build_student_query_procedure())
            lines.append("")

        view_names: list[str] = []
        for stmt in lines:
            vm = re.match(r"CREATE OR REPLACE VIEW `?(\w+)`?", stmt)
            if vm:
                view_names.append(vm.group(1))
        grant_meta[role] = {
            "db_name": db_name,
            "core": sorted(core_set),
            "support": sorted(support),
            "views": view_names,
            "funcs": [
                re.search(r"CREATE FUNCTION (\w+)", f).group(1)
                for f in funcs
            ],
        }

        out_path = OUT_DIR / cfg["file_name"]
        out_path.write_text("\n".join(lines), encoding="utf-8")
        print(f"Wrote {out_path.name}: {len(included)} tables ({len(core_set)} CORE, {len(support)} SUPPORT)")

    write_security_grants(grant_meta)

    # Write role_table_matrix.md
    matrix_lines = [
        "# ARROW Institute ERP — Role-to-Table Matrix (91 Tables × 6 Roles)",
        "",
        "Derived automatically from `arrow_erp` by `generate_role_dbs.py`.",
        "",
        "- **CORE**: Table the role reads/writes directly (`COMMENT='ROLE-CORE'`).",
        "- **SUPPORT**: Parent table added automatically so every foreign key resolves inside the role database (`COMMENT='ROLE-SUPPORT (parent, read-only)'`).",
        "- **Blank (`—`)**: Not present in that role database.",
        "",
        "| # | Table | Owner | Head | Admin | Accountant | Teacher | Student |",
        "|---|---|---|---|---|---|---|---|",
    ]
    roles_order = ["owner", "head", "admin", "accountant", "teacher", "student"]
    for idx, tbl in enumerate(master_tables, 1):
        cells = [matrix[tbl][r] or "—" for r in roles_order]
        matrix_lines.append(f"| {idx} | `{tbl}` | " + " | ".join(cells) + " |")

    # Totals row
    totals = []
    for r in roles_order:
        c = sum(1 for t in master_tables if matrix[t][r] == "CORE")
        s = sum(1 for t in master_tables if matrix[t][r] == "SUPPORT")
        totals.append(f"**{c + s}** ({c}C / {s}S)")
    matrix_lines.append("| | **Total** | " + " | ".join(totals) + " |")

    (OUT_DIR / "role_table_matrix.md").write_text("\n".join(matrix_lines) + "\n", encoding="utf-8")
    print("Wrote role_table_matrix.md")


if __name__ == "__main__":
    main()
