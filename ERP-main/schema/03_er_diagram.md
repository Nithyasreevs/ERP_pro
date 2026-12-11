# ARROW Institute ERP — Simple ER Diagram (21 Tables, 44 Foreign Keys)

Clean, beginner-friendly MySQL 8.0 schema for `arrow_erp`. Every table links cleanly without lookup-table clutter.

```mermaid
erDiagram
    branches ||--o{ staff : "employs"
    branches ||--o{ leads : "tracks"
    branches ||--o{ students : "enrolls"
    branches ||--o{ users : "scopes"
    branches ||--o{ fee_payments : "collects"
    branches ||--o{ expenses : "spends"
    branches ||--o{ budgets : "allocates"
    branches ||--o{ classes : "schedules"
    branches ||--o{ student_attendance : "records"
    branches ||--o{ staff_attendance : "records"
    branches ||--o{ exams : "conducts"
    branches ||--o{ tasks : "assigns"
    branches ||--o{ leave_requests : "receives"
    branches ||--o{ fines : "logs"
    branches ||--o{ payroll : "pays"
    branches ||--o{ field_gps_logs : "pings"
    branches ||--o{ audit_logs : "scopes"

    courses ||--o{ subjects : "contains"
    courses ||--o{ leads : "interested_in"
    courses ||--o{ students : "enrolled_in"
    courses ||--o{ classes : "runs"
    courses ||--o{ exams : "tests"

    subjects ||--o{ classes : "taught_in"

    staff ||--o| users : "logs_in_as"
    staff ||--o{ leads : "follows_up"
    staff ||--o{ fee_payments : "verifies"
    staff ||--o{ expenses : "raises_or_approves"
    staff ||--o{ classes : "teaches"
    staff ||--o{ staff_attendance : "checks_in"
    staff ||--o{ exams : "in_charge_of"
    staff ||--o{ tasks : "owns_or_assigns"
    staff ||--o{ leave_requests : "requests_or_approves"
    staff ||--o{ fines : "incurs_or_approves"
    staff ||--o{ payroll : "paid_via"
    staff ||--o{ field_gps_logs : "pings"

    leads o|--o| students : "converts_to"

    students ||--o| users : "logs_in_as"
    students ||--o{ fee_payments : "pays"
    students ||--o{ student_attendance : "marks"

    users ||--o{ audit_logs : "performs"
```
