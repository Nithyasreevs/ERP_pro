#!/usr/bin/env python3
"""
ARROW Institute ERP — Role Database Importer & Verification Runner
==================================================================
1. Applies role_owner.sql .. role_student.sql and security_grants.sql to MySQL 8
2. Verifies:
   - Zero creation errors
   - Every table has a primary key
   - Zero cross-database foreign keys
   - SHOW CREATE TABLE diff against arrow_erp (excluding COMMENT) is empty
   - Every NAVS menu item (and Student menu item) is covered by >= 1 table
   - Prints summary table (DB, Tables CORE/SUPPORT, Views, FKs)
"""

from __future__ import annotations

import difflib
import os
import re
import shutil
import subprocess
from pathlib import Path

DIR = Path(__file__).resolve().parent
MASTER_DB = os.environ.get("MASTER_DB", "arrow_erp")
DB_HOST = os.environ.get("DB_HOST", "localhost")
DB_PORT = os.environ.get("DB_PORT", "3306")
DB_USER = os.environ.get("DB_USER", "root")
DB_PASSWORD = os.environ.get("MYSQL_PWD", "asd")

ROLE_DBS = [
    ("owner", "arrow_owner", "role_owner.sql"),
    ("head", "arrow_head", "role_head.sql"),
    ("admin", "arrow_admin", "role_admin.sql"),
    ("accountant", "arrow_accountant", "role_accountant.sql"),
    ("teacher", "arrow_teacher", "role_teacher.sql"),
    ("student", "arrow_student", "role_student.sql"),
]

# Menu coverage map: role -> { menu_item: required_tables_any_of_or_all }
MENU_COVERAGE = {
    "owner": {
        "overview": ["branches", "fee_payments", "expenses", "students", "leads", "classes", "issues"],
        "approvals": ["expenses", "fines", "leave_requests", "staff_decisions", "approval_actions"],
        "calendar": ["academic_calendar_events", "classes", "tasks"],
        "syllabus": ["syllabus_topics", "syllabus_completions", "subjects", "courses"],
        "practicals": ["practical_items", "practical_schedules", "exams"],
        "students": ["students", "courses", "branches", "fee_payments"],
        "idcards": ["student_id_cards", "id_card_settings", "students"],
        "leads": ["leads", "lead_followups", "courses", "staff"],
        "field": ["field_gps_points", "field_visit_logs", "staff"],
        "finance": ["fee_payments", "student_fee_plans", "bank_deposits"],
        "expenses": ["expenses", "expense_categories"],
        "budget": ["budgets", "expenses", "expense_categories"],
        "payroll": ["payroll_runs", "payslips", "staff"],
        "kpi": ["kpi_components", "kpi_scores", "kpi_score_details", "increment_tiers", "incentive_rules", "staff_decisions"],
        "sop": ["sop_rules", "fines", "staff"],
        "people": ["staff", "departments", "designations", "branches"],
        "tasks": ["tasks", "staff"],
        "leave": ["leave_requests", "leave_balances", "leave_types"],
        "requests": ["staff_requests", "staff"],
        "issues": ["issues", "staff"],
        "messages": ["message_outbox", "message_templates"],
        "audit": ["audit_logs", "users"],
        "settings": ["system_settings", "branches", "sop_rules"],
    },
    "head": {
        "overview": ["branches", "fee_payments", "expenses", "students", "leads", "classes", "issues"],
        "approvals": ["expenses", "fines", "leave_requests", "fee_payments", "approval_actions"],
        "calendar": ["academic_calendar_events", "classes", "tasks"],
        "syllabus": ["syllabus_topics", "syllabus_completions"],
        "practicals": ["practical_items", "practical_schedules", "assignments"],
        "assess": ["exams", "exam_checklist_items", "exam_hall_tickets", "assessments", "assessment_scores"],
        "attendance": ["staff_attendance", "class_attendance"],
        "finance": ["fee_payments", "student_fee_plans", "bank_deposits"],
        "expenses": ["expenses", "expense_categories"],
        "budget": ["budgets", "expenses"],
        "payroll": ["payroll_runs", "payslips", "branch_rent_payments"],
        "students": ["admission_applications", "students", "student_documents"],
        "idcards": ["student_id_cards", "students"],
        "placement": ["placements", "placement_partners"],
        "squeries": ["student_queries", "students"],
        "mk_school": ["school_visits", "staff"],
        "field": ["field_gps_points", "field_visit_logs", "field_visit_students"],
        "mk_tele": ["tele_call_logs", "staff"],
        "mk_dist": ["distribution_logs", "staff"],
        "mk_staff": ["marketing_targets", "leads", "referrals"],
        "b_inv": ["inventory_items", "branches"],
        "b_appr": ["building_approvals", "branches"],
        "b_maint": ["maintenance_requests", "branches"],
        "b_req": ["purchase_requirements", "branches"],
        "kpi": ["kpi_scores", "kpi_score_details", "staff_decisions"],
        "sop": ["sop_rules", "fines"],
        "people": ["staff", "departments", "designations"],
        "leave": ["leave_requests", "leave_balances"],
        "requests": ["staff_requests", "staff"],
        "messages": ["message_outbox", "message_templates"],
    },
    "admin": {
        "overview": ["students", "leads", "exams", "tasks", "issues"],
        "students": ["students", "admission_applications", "student_documents", "student_enrollments"],
        "leads": ["leads", "lead_followups", "referrals", "tele_call_logs"],
        "field": ["field_gps_points", "field_visit_logs", "field_visit_students", "school_visits", "distribution_logs"],
        "practicals": ["exams", "exam_checklist_items", "exam_hall_tickets"],
        "calendar": ["academic_calendar_events", "classes"],
        "issues": ["issues", "staff"],
        "idcards": ["student_id_cards", "students"],
        "tasks": ["tasks", "staff"],
        "leave": ["leave_requests", "leave_balances"],
        "kpi": ["kpi_scores", "kpi_score_details"],
        "requests": ["staff_requests"],
        "sop": ["fines", "sop_rules"],
        "salary": ["payslips", "payroll_runs"],
        "messages": ["message_outbox", "message_templates"],
    },
    "accountant": {
        "overview": ["fee_payments", "expenses", "bank_deposits", "students"],
        "recordpay": ["fee_payments", "student_fee_plans", "payment_modes"],
        "recordexp": ["expenses", "expense_categories"],
        "finance": ["fee_payments", "student_fee_plans", "bank_deposits", "budgets", "branch_rent_payments"],
        "attendance": ["staff_attendance", "staff"],
        "admission": ["admission_applications", "students", "student_documents", "document_sequences"],
        "idcards": ["student_id_cards", "students"],
        "tasks": ["tasks"],
        "leave": ["leave_requests", "leave_balances"],
        "kpi": ["kpi_scores", "kpi_score_details"],
        "requests": ["staff_requests"],
    },
    "teacher": {
        "overview": ["classes", "tasks", "staff_attendance"],
        "calendar": ["classes", "class_attendance", "tasks", "academic_calendar_events"],
        "practicals": ["practical_items", "practical_schedules", "assignments", "assessments", "assessment_scores"],
        "syllabus": ["syllabus_topics", "syllabus_completions"],
        "marketing": ["leads", "lead_followups", "referrals", "field_gps_points", "field_visit_logs"],
        "kpi": ["kpi_scores", "kpi_score_details"],
        "leave": ["leave_requests", "leave_balances"],
        "requests": ["staff_requests"],
        "sop": ["fines", "sop_rules"],
        "salary": ["payslips", "payroll_runs"],
    },
    "student": {
        "My profile": ["students"],
        "Fees & receipts": ["student_fee_plans", "fee_payments"],
        "Attendance": ["class_attendance", "classes"],
        "Timetable": ["classes", "subjects"],
        "Exams & hall tickets": ["exam_hall_tickets", "exams"],
        "Results": ["assessments", "assessment_scores"],
        "ID card": ["student_id_cards"],
        "Queries": ["student_queries"],
        "Placement & training": ["placements"],
    },
}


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
    raise FileNotFoundError("Could not locate mysql CLI.")


MYSQL_BIN = find_mysql_bin()


def run_mysql(sql: str, batch: bool = True) -> str:
    env = os.environ.copy()
    env["MYSQL_PWD"] = DB_PASSWORD
    cmd = [MYSQL_BIN, "-h", DB_HOST, "-P", DB_PORT, "-u", DB_USER, "--default-character-set=utf8mb4"]
    if batch:
        cmd.extend(["--batch", "--raw", "--skip-column-names"])
    proc = subprocess.run(cmd, input=sql, text=True, encoding="utf-8", capture_output=True, env=env)
    if proc.returncode != 0:
        raise RuntimeError(f"MySQL failed: {proc.stderr.strip()}")
    return proc.stdout


def normalize_ddl(ddl: str) -> str:
    ddl = re.sub(r"\s+AUTO_INCREMENT=\d+", "", ddl)
    ddl = re.sub(r"\s+COMMENT='(?:[^'\\]|\\.)*'", "", ddl)
    return ddl.strip()


def show_creates_batch(db: str, tables: list[str]) -> dict[str, str]:
    sql = "\n".join(f"SHOW CREATE TABLE `{db}`.`{t}`;" for t in tables)
    out = run_mysql(sql)
    res: dict[str, str] = {}
    for line in out.splitlines():
        if "\t" not in line:
            continue
        tname, ddl = line.split("\t", 1)
        res[tname.strip()] = ddl.replace("\\n", "\n").strip()
    return res


def main() -> None:
    # 1. Execute all 6 role SQL files + security_grants.sql
    for _, db_name, fname in ROLE_DBS:
        sql_text = (DIR / fname).read_text(encoding="utf-8")
        run_mysql(sql_text, batch=False)
        print(f"[OK] Loaded {fname} -> {db_name}", flush=True)

    grants_sql = (DIR / "security_grants.sql").read_text(encoding="utf-8")
    run_mysql(grants_sql, batch=False)
    print("[OK] Loaded security_grants.sql", flush=True)

    # 2. Check missing PKs & cross-DB FKs
    missing_pks = run_mysql(
        """
        SELECT t.table_schema, t.table_name
        FROM information_schema.tables t
        LEFT JOIN information_schema.table_constraints tc
          ON tc.table_schema = t.table_schema AND tc.table_name = t.table_name AND tc.constraint_type = 'PRIMARY KEY'
        WHERE t.table_schema IN ('arrow_owner','arrow_head','arrow_admin','arrow_accountant','arrow_teacher','arrow_student')
          AND t.table_type = 'BASE TABLE' AND tc.constraint_name IS NULL;
        """
    ).strip()
    assert not missing_pks, f"Tables missing PK:\n{missing_pks}"
    print("[PASS] Check 2: Every table in all 6 role DBs has a PRIMARY KEY.", flush=True)

    cross_fks = run_mysql(
        """
        SELECT table_schema, table_name, constraint_name, referenced_table_schema
        FROM information_schema.key_column_usage
        WHERE table_schema IN ('arrow_owner','arrow_head','arrow_admin','arrow_accountant','arrow_teacher','arrow_student')
          AND referenced_table_schema IS NOT NULL
          AND referenced_table_schema <> table_schema;
        """
    ).strip()
    assert not cross_fks, f"Cross-database FKs found:\n{cross_fks}"
    print("[PASS] Check 3: Zero cross-database foreign keys across all 6 role DBs.", flush=True)

    # 3. Verify SHOW CREATE TABLE matches master (except COMMENT)
    master_tables = run_mysql(
        f"SELECT table_name FROM information_schema.tables WHERE table_schema='{MASTER_DB}' AND table_type='BASE TABLE' ORDER BY table_name;"
    ).splitlines()
    master_ddls = {
        t: normalize_ddl(ddl) for t, ddl in show_creates_batch(MASTER_DB, master_tables).items()
    }

    diffs_found = []
    for _, db_name, _ in ROLE_DBS:
        tbls = run_mysql(
            f"SELECT table_name FROM information_schema.tables WHERE table_schema='{db_name}' AND table_type='BASE TABLE' ORDER BY table_name;"
        ).splitlines()
        role_ddls = show_creates_batch(db_name, tbls)
        for tbl in tbls:
            role_ddl = normalize_ddl(role_ddls[tbl])
            if role_ddl != master_ddls[tbl]:
                diff = "\n".join(
                    difflib.unified_diff(
                        master_ddls[tbl].splitlines(),
                        role_ddl.splitlines(),
                        fromfile=f"{MASTER_DB}.{tbl}",
                        tofile=f"{db_name}.{tbl}",
                    )
                )
                diffs_found.append(diff)
    assert not diffs_found, "DDL diffs found:\n" + "\n".join(diffs_found[:5])
    print("[PASS] Check 4: Every SHOW CREATE TABLE matches arrow_erp identically (excluding COMMENT).", flush=True)

    # 4. Verify student privacy (no direct base-table privileges, views work)
    stu_tbl_privs = run_mysql(
        """
        SELECT tp.table_name, tp.privilege_type
        FROM information_schema.table_privileges tp
        JOIN information_schema.tables t
          ON t.table_schema = tp.table_schema AND t.table_name = tp.table_name
        WHERE tp.grantee LIKE '%erp_student_user%' AND t.table_type = 'BASE TABLE';
        """
    ).strip()
    assert not stu_tbl_privs, f"erp_student_user has direct table privileges:\n{stu_tbl_privs}"
    env_stu = os.environ.copy()
    env_stu["MYSQL_PWD"] = "CHANGE_ME_Student@2026"
    p_deny = subprocess.run(
        [MYSQL_BIN, "-h", DB_HOST, "-P", DB_PORT, "-u", "erp_student_user", "-e", "SELECT * FROM arrow_student.students LIMIT 1;"],
        env=env_stu, capture_output=True, text=True
    )
    assert p_deny.returncode != 0, "erp_student_user should be denied direct table access!"
    p_allow = subprocess.run(
        [MYSQL_BIN, "-h", DB_HOST, "-P", DB_PORT, "-u", "erp_student_user", "-e", "SET @erp_student_id = 1; SELECT * FROM arrow_student.v_my_profile LIMIT 1;"],
        env=env_stu, capture_output=True, text=True
    )
    assert p_allow.returncode == 0, f"erp_student_user failed reading v_my_profile: {p_allow.stderr}"
    print("[PASS] Privacy check: erp_student_user denied direct tables, allowed v_my_* views.", flush=True)

    # 5. Verify menu item coverage + print summary
    summary_rows = []
    uncovered_all = []
    for role, db_name, _ in ROLE_DBS:
        tbls_raw = run_mysql(
            f"SELECT table_name, table_comment FROM information_schema.tables WHERE table_schema='{db_name}' AND table_type='BASE TABLE';"
        ).splitlines()
        tbl_set = set()
        core_cnt = 0
        sup_cnt = 0
        for row in tbls_raw:
            tname, cmt = row.split("\t")
            tbl_set.add(tname)
            if cmt.startswith("ROLE-CORE"):
                core_cnt += 1
            elif cmt.startswith("ROLE-SUPPORT"):
                sup_cnt += 1

        view_cnt = int(
            run_mysql(
                f"SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='{db_name}' AND table_type='VIEW';"
            ).strip()
        )
        fk_cnt = int(
            run_mysql(
                f"SELECT COUNT(*) FROM information_schema.table_constraints WHERE constraint_schema='{db_name}' AND constraint_type='FOREIGN KEY';"
            ).strip()
        )

        # Menu coverage
        for item, req_tbls in MENU_COVERAGE[role].items():
            if not all(t in tbl_set for t in req_tbls):
                missing = [t for t in req_tbls if t not in tbl_set]
                uncovered_all.append((role, item, missing))

        summary_rows.append((db_name, len(tbl_set), core_cnt, sup_cnt, view_cnt, fk_cnt))

    assert not uncovered_all, f"Uncovered menu items: {uncovered_all}"
    print("[PASS] Check 5: Every NAVS & Student menu item is 100% covered.", flush=True)

    owner_total = next(r[1] for r in summary_rows if r[0] == "arrow_owner")
    assert owner_total == len(master_tables), f"Expected arrow_owner={len(master_tables)}, got {owner_total}"
    print(f"[PASS] Check 6: arrow_owner equals all {owner_total} master tables.\n", flush=True)

    print(f"{'Database':<18} {'Tables (CORE / SUPPORT)':<26} {'Views':<8} {'Foreign Keys':<12}")
    print("-" * 68)
    for db, tot, c, s, v, fk in summary_rows:
        t_str = f"{tot} ({c} / {s})"
        print(f"{db:<18} {t_str:<26} {v:<8} {fk:<12}")


if __name__ == "__main__":
    main()
