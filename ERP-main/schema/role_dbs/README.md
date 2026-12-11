# ARROW Institute ERP — Role-Based Databases

Six self-contained, empty MySQL 8 schemas derived automatically from the single source of truth **`arrow_erp`** ([01_schema.sql](file:///d:/KT/ERP/schema/01_schema.sql)):

| Database | SQL File | Purpose |
|---|---|---|
| `arrow_owner` | `role_owner.sql` | Owner — all 91 tables across all branches |
| `arrow_head` | `role_head.sql` | Branch Head — branch operations, approvals, hubs + `v_branch_*` views |
| `arrow_admin` | `role_admin.sql` | Admin Office & Marketing Field + `v_branch_*` & `v_my_*` views |
| `arrow_accountant` | `role_accountant.sql` | Accountant — fees, expenses, admissions, attendance + `v_branch_*` & `v_my_*` views |
| `arrow_teacher` | `role_teacher.sql` | Teaching Staff — timetable, syllabus, practicals, marks + `v_branch_*` & `v_my_*` views |
| `arrow_student` | `role_student.sql` | Student Portal — view-only `v_my_*` views + `sp_submit_my_query` procedure |

---

## Execution Order (from `d:\KT\ERP\schema\role_dbs`)

1. **Ensure the master database (`arrow_erp`) is created:**
   ```powershell
   $env:MYSQL_PWD = 'asd'
   Get-Content -Raw ..\01_schema.sql | mysql -u root
   ```

2. **(Optional) Regenerate all role SQL files, `security_grants.sql`, and `role_table_matrix.md` from `arrow_erp`:**
   ```powershell
   python generate_role_dbs.py
   ```

3. **Create all 6 role databases, apply least-privilege grants, and run all automated verification checks:**
   ```powershell
   python verify_role_dbs.py
   ```
   *(Or import `role_owner.sql` through `role_student.sql` and `security_grants.sql` manually in MySQL Workbench, then run `verify_role_dbs.sql`.)*

---

## Setting Session Variables for Role Views
Before querying `v_branch_*` or `v_my_*` views, set the session context variables for the logged-in user:
```sql
-- Branch staff (Head / Admin / Accountant / Teacher)
SET @erp_branch_id = 1;
SET @erp_staff_id  = 12;

-- Student portal
SET @erp_student_id = 101;
SELECT * FROM arrow_student.v_my_fees;
CALL arrow_student.sp_submit_my_query('ID Card', 'Need corrected phone number');
```

---

## Viewing Any Role Database as an ER Diagram in MySQL Workbench
1. Open MySQL Workbench and connect to your local `MySQL80` server.
2. In the top menu click **Database → Reverse Engineer...**.
3. Complete the connection step and click **Next**.
4. Select one role schema (for example `arrow_student` or `arrow_accountant`) and click **Next** → **Execute**.
5. Finish the wizard to inspect that role's tables (`ROLE-CORE` vs `ROLE-SUPPORT`), primary keys, and internal foreign keys without clutter from unrelated roles.

---

## Security & Production Note
- `security_grants.sql` creates placeholder users (`erp_owner_user`, `erp_head_user`, `erp_admin_user`, `erp_accountant_user`, `erp_teacher_user`, `erp_student_user`). **Change every `CHANGE_ME_*` password before use outside local development.**
- In production, keep **one** master database (`arrow_erp`) as the single source of truth and apply the same per-role table/view/procedure `GRANT`s directly on `arrow_erp`. Use the 6 split databases for design review and clean ER diagrams.
