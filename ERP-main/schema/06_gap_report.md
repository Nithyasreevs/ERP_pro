# ARROW Institute ERP — Owner-Only Scope Summary

This schema intentionally includes **only the `owner` role** (`27` tables, `43` foreign keys, `1` summary view) so the database stays clean, readable, and easy to maintain.

## Removed (Non-Owner Roles Excluded For Now)
- **RBAC multi-role tables**: `roles`, `modules`, `permissions`, `role_permissions` (only `users.role = 'owner'` exists now).
- **Student login & portal**: `student` role, `student_queries`, `placements`, `placement_partners`, `admission_applications`, `student_documents`, `student_enrollments`.
- **Head-only hubs**: Building (`inventory_items`, `building_approvals`, `maintenance_requests`, `purchase_requirements`), Marketing sub-logs (`school_visits`, `tele_call_logs`, `distribution_logs`, `field_visit_logs`, `field_visit_students`, `referrals`), `branch_rent_payments`, `assessments`, `assessment_scores`.
- **Accountant-only daily cash book**: `bank_deposits`, `daily_cash_closings`, `daily_cash_denominations`, `student_daily_attendance`, `staff_attendance`.
- **Teacher-only planning**: `assignments`, `tele_calling_prospects`, `practical_items`, `practical_schedules`.
- **Extra lookup tables**: Replaced 17 separate `lookup_*` tables with direct, readable `ENUM` / `VARCHAR` columns matching the UI rows.
