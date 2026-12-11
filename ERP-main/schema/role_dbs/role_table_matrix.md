# ARROW Institute ERP — Role-to-Table Matrix (91 Tables × 6 Roles)

Derived automatically from `arrow_erp` by `generate_role_dbs.py`.

- **CORE**: Table the role reads/writes directly (`COMMENT='ROLE-CORE'`).
- **SUPPORT**: Parent table added automatically so every foreign key resolves inside the role database (`COMMENT='ROLE-SUPPORT (parent, read-only)'`).
- **Blank (`—`)**: Not present in that role database.

| # | Table | Owner | Head | Admin | Accountant | Teacher | Student |
|---|---|---|---|---|---|---|---|
| 1 | `academic_calendar_events` | CORE | CORE | CORE | — | CORE | — |
| 2 | `academic_years` | CORE | SUPPORT | SUPPORT | — | SUPPORT | — |
| 3 | `admission_applications` | CORE | CORE | CORE | CORE | — | — |
| 4 | `approval_actions` | CORE | CORE | — | — | — | — |
| 5 | `assessment_scores` | CORE | CORE | — | — | CORE | CORE |
| 6 | `assessments` | CORE | CORE | — | — | CORE | CORE |
| 7 | `assignments` | CORE | CORE | CORE | — | CORE | — |
| 8 | `attachments` | CORE | CORE | CORE | CORE | CORE | SUPPORT |
| 9 | `audit_logs` | CORE | CORE | CORE | CORE | CORE | — |
| 10 | `bank_deposits` | CORE | CORE | — | CORE | — | — |
| 11 | `branch_rent_payments` | CORE | CORE | — | CORE | — | — |
| 12 | `branches` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 13 | `budgets` | CORE | CORE | — | CORE | — | — |
| 14 | `building_approvals` | CORE | CORE | — | — | — | — |
| 15 | `class_attendance` | CORE | CORE | — | — | CORE | CORE |
| 16 | `classes` | CORE | CORE | CORE | — | CORE | CORE |
| 17 | `course_fee_structures` | CORE | — | — | — | — | — |
| 18 | `course_universities` | CORE | — | — | — | — | — |
| 19 | `courses` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 20 | `departments` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 21 | `designations` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 22 | `distribution_logs` | CORE | CORE | CORE | — | — | — |
| 23 | `document_sequences` | CORE | — | — | CORE | — | — |
| 24 | `exam_checklist_items` | CORE | CORE | CORE | — | — | — |
| 25 | `exam_hall_tickets` | CORE | CORE | CORE | — | — | CORE |
| 26 | `exams` | CORE | CORE | CORE | — | CORE | CORE |
| 27 | `expense_categories` | CORE | SUPPORT | — | SUPPORT | — | — |
| 28 | `expenses` | CORE | CORE | — | CORE | — | — |
| 29 | `fee_payments` | CORE | CORE | — | CORE | — | CORE |
| 30 | `fee_types` | CORE | SUPPORT | — | SUPPORT | — | SUPPORT |
| 31 | `field_gps_points` | CORE | CORE | CORE | — | CORE | — |
| 32 | `field_visit_logs` | CORE | CORE | CORE | — | CORE | — |
| 33 | `field_visit_students` | CORE | CORE | CORE | — | CORE | — |
| 34 | `fines` | CORE | CORE | CORE | — | CORE | — |
| 35 | `holidays` | CORE | — | — | — | — | — |
| 36 | `id_card_settings` | CORE | — | — | — | — | — |
| 37 | `incentive_rules` | CORE | — | — | — | — | — |
| 38 | `increment_tiers` | CORE | — | — | — | — | — |
| 39 | `inventory_items` | CORE | CORE | — | — | — | — |
| 40 | `issues` | CORE | CORE | CORE | — | — | — |
| 41 | `kpi_components` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | — |
| 42 | `kpi_score_details` | CORE | CORE | CORE | CORE | CORE | — |
| 43 | `kpi_scores` | CORE | CORE | CORE | CORE | CORE | — |
| 44 | `lead_followups` | CORE | CORE | CORE | — | CORE | — |
| 45 | `lead_sources` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 46 | `leads` | CORE | CORE | CORE | SUPPORT | CORE | SUPPORT |
| 47 | `leave_balances` | CORE | CORE | CORE | CORE | CORE | — |
| 48 | `leave_requests` | CORE | CORE | CORE | CORE | CORE | — |
| 49 | `leave_types` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | — |
| 50 | `lookup_types` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | — |
| 51 | `lookup_values` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | — |
| 52 | `maintenance_requests` | CORE | CORE | — | — | — | — |
| 53 | `marketing_targets` | CORE | CORE | CORE | — | — | — |
| 54 | `message_outbox` | CORE | CORE | CORE | CORE | — | — |
| 55 | `message_templates` | CORE | SUPPORT | SUPPORT | SUPPORT | — | — |
| 56 | `modules` | CORE | — | — | — | — | — |
| 57 | `payment_modes` | CORE | SUPPORT | — | SUPPORT | — | SUPPORT |
| 58 | `payroll_runs` | CORE | CORE | CORE | CORE | CORE | — |
| 59 | `payslips` | CORE | CORE | CORE | CORE | CORE | — |
| 60 | `permissions` | CORE | — | — | — | — | — |
| 61 | `placement_partners` | CORE | CORE | — | — | — | SUPPORT |
| 62 | `placements` | CORE | CORE | — | — | — | CORE |
| 63 | `practical_items` | CORE | CORE | SUPPORT | — | CORE | — |
| 64 | `practical_schedules` | CORE | CORE | CORE | — | CORE | — |
| 65 | `purchase_requirements` | CORE | CORE | — | — | — | — |
| 66 | `referrals` | CORE | CORE | CORE | — | CORE | — |
| 67 | `role_modules` | CORE | — | — | — | — | — |
| 68 | `role_permissions` | CORE | — | — | — | — | — |
| 69 | `roles` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 70 | `school_visits` | CORE | CORE | CORE | — | — | — |
| 71 | `sop_rules` | CORE | SUPPORT | SUPPORT | — | SUPPORT | — |
| 72 | `staff` | CORE | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 73 | `staff_attendance` | CORE | CORE | — | CORE | CORE | — |
| 74 | `staff_decisions` | CORE | CORE | — | — | — | — |
| 75 | `staff_requests` | CORE | CORE | CORE | CORE | CORE | — |
| 76 | `staff_subject_assignments` | CORE | CORE | — | — | CORE | — |
| 77 | `student_documents` | CORE | CORE | CORE | CORE | — | — |
| 78 | `student_enrollments` | CORE | CORE | CORE | — | — | — |
| 79 | `student_fee_plans` | CORE | CORE | — | CORE | — | CORE |
| 80 | `student_id_cards` | CORE | CORE | CORE | CORE | — | CORE |
| 81 | `student_queries` | CORE | CORE | CORE | — | — | CORE |
| 82 | `students` | CORE | CORE | CORE | CORE | SUPPORT | CORE |
| 83 | `subjects` | CORE | SUPPORT | SUPPORT | — | SUPPORT | SUPPORT |
| 84 | `syllabus_completions` | CORE | CORE | — | — | CORE | — |
| 85 | `syllabus_topics` | CORE | CORE | — | — | CORE | — |
| 86 | `system_settings` | CORE | — | — | — | — | — |
| 87 | `tasks` | CORE | CORE | CORE | CORE | CORE | — |
| 88 | `tele_call_logs` | CORE | CORE | CORE | — | — | — |
| 89 | `universities` | CORE | SUPPORT | SUPPORT | SUPPORT | SUPPORT | SUPPORT |
| 90 | `user_sessions` | CORE | CORE | CORE | CORE | CORE | — |
| 91 | `users` | CORE | CORE | CORE | CORE | CORE | SUPPORT |
| | **Total** | **91** (91C / 0S) | **79** (61C / 18S) | **55** (38C / 17S) | **42** (25C / 17S) | **48** (32C / 16S) | **27** (12C / 15S) |
