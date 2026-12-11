# ARROW Institute ERP — Owner Role Module Coverage (23 / 23)

All 23 menu items in `NAVS.owner` (`ARROW_Institute_ERP.html`) map directly to the 27 clean tables.

| Group | Module | Tables Read | Tables Written |
|---|---|---|---|
| **Control** | `overview` | `branches`, `v_owner_branch_summary`, `fee_payments`, `expenses`, `students`, `leads`, `classes`, `issues` | — |
| **Control** | `approvals` | `expenses`, `fines`, `leave_requests`, `kpi_decisions`, `staff` | `expenses`, `fines`, `leave_requests`, `kpi_decisions`, `staff`, `messages`, `audit_logs` |
| **Academics** | `calendar` | `classes`, `tasks`, `staff`, `courses`, `subjects` | `classes`, `tasks`, `audit_logs` |
| **Academics** | `syllabus` | `syllabus_progress`, `subjects`, `courses`, `staff` | `syllabus_progress` |
| **Academics** | `practicals` | `syllabus_progress`, `exams`, `staff`, `subjects` | `exams`, `audit_logs` |
| **Academics** | `students` | `students`, `courses`, `branches`, `fee_payments` | `students`, `audit_logs` |
| **Academics** | `idcards` | `student_id_cards`, `students`, `courses`, `branches` | `student_id_cards`, `audit_logs` |
| **Growth** | `leads` | `leads`, `courses`, `staff`, `branches` | `leads`, `students`, `audit_logs` |
| **Growth** | `field` | `field_gps_logs`, `staff`, `branches` | — |
| **Money** | `finance` | `fee_payments`, `students`, `courses`, `branches` | `messages`, `audit_logs` |
| **Money** | `expenses` | `expenses`, `staff`, `branches` | `expenses`, `audit_logs` |
| **Money** | `budget` | `budgets`, `expenses`, `staff`, `branches` | `budgets`, `audit_logs` |
| **Money** | `payroll` | `payroll_records`, `staff`, `kpi_decisions`, `fines`, `leave_requests`, `settings` | `payroll_records`, `audit_logs` |
| **People & rules** | `kpi` | `kpi_decisions`, `staff`, `settings`, `fines` | `kpi_decisions`, `staff`, `messages`, `audit_logs` |
| **People & rules** | `sop` | `sop_rules`, `fines`, `staff` | `sop_rules`, `fines`, `messages`, `audit_logs` |
| **People & rules** | `people` | `staff`, `branches`, `fines` | `staff`, `audit_logs` |
| **People & rules** | `tasks` | `tasks`, `classes`, `leads`, `exams`, `leave_requests`, `staff` | `tasks`, `audit_logs` |
| **People & rules** | `leave` | `leave_requests`, `staff` | `leave_requests`, `audit_logs` |
| **System** | `requests` | `staff_requests`, `staff`, `branches` | `staff_requests`, `audit_logs` |
| **System** | `issues` | `issues`, `staff`, `branches` | `issues`, `audit_logs` |
| **System** | `messages` | `messages`, `settings` | `settings`, `messages`, `audit_logs` |
| **System** | `audit` | `audit_logs`, `branches` | — (insert-only) |
| **System** | `settings` | `branches`, `settings`, `sop_rules` | `branches`, `settings`, `audit_logs` |
