# ARROW Institute ERP — Data Dictionary

- **Total Tables**: 21
- **Total Columns**: 233
- **Total Foreign Keys**: 44
- **Total Explicit Indexes (Unique + Non-Unique)**: 21
- **Total Views**: 1

## `branches`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `code` | `VARCHAR(16)` | NO | — | Unique short code |
| `name` | `VARCHAR(120)` | NO | — | Display name |
| `city` | `VARCHAR(100)` | YES | — | city for branches |
| `phone` | `VARCHAR(20)` | YES | — | Contact phone number |
| `latitude` | `DECIMAL(10,7)` | YES | — | latitude for branches |
| `longitude` | `DECIMAL(10,7)` | YES | — | longitude for branches |
| `is_active` | `TINYINT(1)` | NO | — | Whether the record is active |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `courses`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `code` | `VARCHAR(24)` | NO | — | Unique short code |
| `name` | `VARCHAR(150)` | NO | — | Display name |
| `department` | `ENUM('Hotel Management', 'Paramedical')` | NO | — | department for courses |
| `duration_years` | `TINYINT UNSIGNED` | NO | — | duration years for courses |
| `universities` | `VARCHAR(200)` | NO | — | universities for courses |
| `yearly_fee` | `DECIMAL(12,2)` | NO | — | yearly fee for courses |
| `exam_fee` | `DECIMAL(12,2)` | NO | — | exam fee for courses |
| `kit_fee` | `DECIMAL(12,2)` | NO | — | kit fee for courses |
| `convocation_fee` | `DECIMAL(12,2)` | NO | — | convocation fee for courses |
| `project_fee` | `DECIMAL(12,2)` | NO | — | project fee for courses |
| `application_fee` | `DECIMAL(12,2)` | NO | — | application fee for courses |
| `is_active` | `TINYINT(1)` | NO | — | Whether the record is active |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `subjects`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `course_id` | `BIGINT UNSIGNED` | NO | FK → `courses(id)` | Linked course ID |
| `year_no` | `TINYINT UNSIGNED` | NO | — | year no for subjects |
| `name` | `VARCHAR(150)` | NO | — | Display name |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `staff`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `employee_code` | `VARCHAR(32)` | NO | — | employee code for staff |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `name` | `VARCHAR(120)` | NO | — | Display name |
| `phone` | `VARCHAR(20)` | NO | — | Contact phone number |
| `email` | `VARCHAR(160)` | YES | — | Email address |
| `role` | `ENUM('head', 'admin', 'accountant', 'teacher')` | NO | — | role for staff |
| `department` | `VARCHAR(80)` | NO | — | department for staff |
| `designation` | `VARCHAR(120)` | NO | — | designation for staff |
| `is_marketing` | `TINYINT(1)` | NO | — | is marketing for staff |
| `salary` | `DECIMAL(12,2)` | NO | — | salary for staff |
| `joined_on` | `DATE` | NO | — | joined on for staff |
| `monthly_admission_target` | `INT UNSIGNED` | NO | — | monthly admission target for staff |
| `status` | `ENUM('Active', 'Inactive', 'Resigned')` | NO | — | Current workflow status |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `leads`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `course_id` | `BIGINT UNSIGNED` | NO | FK → `courses(id)` | Linked course ID |
| `assigned_staff_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | assigned staff id for leads |
| `name` | `VARCHAR(120)` | NO | — | Display name |
| `phone` | `VARCHAR(20)` | NO | — | Contact phone number |
| `source` | `ENUM('Walk-in', 'Instagram', 'School visit', 'Referral', 'Newspaper', 'Google', 'Tele calling')` | NO | — | source for leads |
| `status` | `ENUM('New', 'Follow-up', 'Visited', 'Admitted', 'Lost')` | NO | — | Current workflow status |
| `next_follow_up` | `DATE` | YES | — | next follow up for leads |
| `admitted_on` | `DATE` | YES | — | admitted on for leads |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `students`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `student_code` | `VARCHAR(32)` | NO | — | student code for students |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `course_id` | `BIGINT UNSIGNED` | NO | FK → `courses(id)` | Linked course ID |
| `lead_id` | `BIGINT UNSIGNED` | YES | FK → `leads(id)` | lead id for students |
| `name` | `VARCHAR(120)` | NO | — | Display name |
| `phone` | `VARCHAR(20)` | NO | — | Contact phone number |
| `email` | `VARCHAR(160)` | YES | — | Email address |
| `dob` | `DATE` | YES | — | dob for students |
| `gender` | `ENUM('Male', 'Female', 'Other')` | YES | — | gender for students |
| `blood_group` | `VARCHAR(8)` | YES | — | blood group for students |
| `father_name` | `VARCHAR(120)` | YES | — | father name for students |
| `parent_phone` | `VARCHAR(20)` | YES | — | parent phone for students |
| `address` | `TEXT` | YES | — | address for students |
| `university` | `VARCHAR(80)` | NO | — | university for students |
| `current_year` | `TINYINT UNSIGNED` | NO | — | current year for students |
| `from_semester` | `TINYINT UNSIGNED` | NO | — | from semester for students |
| `admission_date` | `DATE` | NO | — | admission date for students |
| `marks_avg` | `DECIMAL(5,2)` | YES | — | marks avg for students |
| `photo_url` | `VARCHAR(255)` | YES | — | photo url for students |
| `status` | `ENUM('Active', 'Dropped', 'Completed')` | NO | — | Current workflow status |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `users`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `name` | `VARCHAR(120)` | NO | — | Display name |
| `email` | `VARCHAR(160)` | NO | — | Email address |
| `phone` | `VARCHAR(20)` | YES | — | Contact phone number |
| `password_hash` | `VARCHAR(255)` | NO | — | password hash for users |
| `role` | `ENUM('owner', 'head', 'admin', 'accountant', 'teacher', 'student')` | NO | — | role for users |
| `branch_id` | `BIGINT UNSIGNED` | YES | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | Linked staff member ID |
| `student_id` | `BIGINT UNSIGNED` | YES | FK → `students(id)` | Linked student ID |
| `is_active` | `TINYINT(1)` | NO | — | Whether the record is active |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `fee_payments`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | UQ, FK → `branches(id)` | Branch scope foreign key |
| `student_id` | `BIGINT UNSIGNED` | NO | FK → `students(id)` | Linked student ID |
| `receipt_no` | `VARCHAR(40)` | NO | UQ | receipt no for fee payments |
| `fee_type` | `ENUM('Course fee', 'Exam fee', 'Application fee', 'Kit fee', 'Convocation fee', 'Project fee', 'Fine')` | NO | — | fee type for fee payments |
| `semester_no` | `TINYINT UNSIGNED` | YES | — | semester no for fee payments |
| `amount` | `DECIMAL(12,2)` | NO | — | Monetary amount in INR |
| `payment_mode` | `ENUM('Cash', 'UPI', 'Net banking', 'Training')` | NO | — | payment mode for fee payments |
| `paid_on` | `DATE` | NO | — | paid on for fee payments |
| `proof_url` | `VARCHAR(255)` | YES | — | proof url for fee payments |
| `status` | `ENUM('Draft', 'Pending', 'Verified', 'Rejected')` | NO | — | Current workflow status |
| `verified_by_staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | verified by staff id for fee payments |
| `rejection_note` | `VARCHAR(255)` | YES | — | rejection note for fee payments |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `expenses`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `raised_by_staff_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | raised by staff id for expenses |
| `expense_date` | `DATE` | NO | — | expense date for expenses |
| `category` | `ENUM('Refreshment', 'Transport', 'Maintenance', 'Practical', 'Marketing', 'Phone bill', 'Electric bill', 'Purchase', 'Others', 'Bank transfer')` | NO | — | category for expenses |
| `description` | `VARCHAR(255)` | YES | — | description for expenses |
| `amount` | `DECIMAL(12,2)` | NO | — | Monetary amount in INR |
| `approval_level` | `ENUM('head', 'owner')` | NO | — | approval level for expenses |
| `status` | `ENUM('Draft', 'Pending', 'Approved', 'Rejected')` | NO | — | Current workflow status |
| `approved_by_staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | approved by staff id for expenses |
| `bill_url` | `VARCHAR(255)` | YES | — | bill url for expenses |
| `rejection_note` | `VARCHAR(255)` | YES | — | rejection note for expenses |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `budgets`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | UQ, FK → `branches(id)` | Branch scope foreign key |
| `category` | `VARCHAR(64)` | NO | UQ | category for budgets |
| `budget_amount` | `DECIMAL(12,2)` | NO | — | budget amount for budgets |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `classes`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `course_id` | `BIGINT UNSIGNED` | NO | FK → `courses(id)` | Linked course ID |
| `subject_id` | `BIGINT UNSIGNED` | NO | FK → `subjects(id)` | Linked subject ID |
| `teacher_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | teacher id for classes |
| `class_date` | `DATE` | NO | — | class date for classes |
| `class_time` | `TIME` | NO | — | class time for classes |
| `year_no` | `TINYINT UNSIGNED` | NO | — | year no for classes |
| `class_type` | `ENUM('Theory', 'Practical')` | NO | — | class type for classes |
| `topic` | `VARCHAR(200)` | YES | — | topic for classes |
| `status` | `ENUM('Planned', 'Done', 'Not done', 'Rescheduled')` | NO | — | Current workflow status |
| `total_students` | `INT UNSIGNED` | NO | — | total students for classes |
| `present_count` | `INT UNSIGNED` | NO | — | present count for classes |
| `proof_url` | `VARCHAR(255)` | YES | — | proof url for classes |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `student_attendance`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `student_id` | `BIGINT UNSIGNED` | NO | UQ, FK → `students(id)` | Linked student ID |
| `attendance_date` | `DATE` | NO | UQ | attendance date for student attendance |
| `status` | `ENUM('Present', 'Absent', 'Training', 'Irregular')` | NO | — | Current workflow status |

## `staff_attendance`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | NO | UQ, FK → `staff(id)` | Linked staff member ID |
| `attendance_date` | `DATE` | NO | UQ | attendance date for staff attendance |
| `status` | `ENUM('Present', 'Absent', 'Half day', 'Field visit')` | NO | — | Current workflow status |
| `check_in` | `TIME` | YES | — | check in for staff attendance |
| `check_out` | `TIME` | YES | — | check out for staff attendance |

## `exams`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `course_id` | `BIGINT UNSIGNED` | YES | FK → `courses(id)` | Linked course ID |
| `in_charge_staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | in charge staff id for exams |
| `title` | `VARCHAR(200)` | NO | — | Item or record title |
| `kind` | `ENUM('University', 'Internal', 'Practical')` | NO | — | kind for exams |
| `exam_date` | `DATE` | NO | — | exam date for exams |
| `status` | `ENUM('Upcoming', 'Pending docs', 'Submitted', 'Completed')` | NO | — | Current workflow status |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `tasks`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | Linked staff member ID |
| `assigned_by_staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | assigned by staff id for tasks |
| `category` | `ENUM('Academic', 'Administrative', 'Marketing', 'Accounts')` | NO | — | category for tasks |
| `title` | `VARCHAR(200)` | NO | — | Item or record title |
| `due_date` | `DATE` | NO | — | due date for tasks |
| `priority` | `ENUM('Low', 'Medium', 'High')` | NO | — | priority for tasks |
| `is_done` | `TINYINT(1)` | NO | — | is done for tasks |
| `done_on` | `DATE` | YES | — | done on for tasks |
| `proof_url` | `VARCHAR(255)` | YES | — | proof url for tasks |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `leave_requests`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | Linked staff member ID |
| `leave_type` | `ENUM('Casual', 'LOP')` | NO | — | leave type for leave requests |
| `from_date` | `DATE` | NO | — | from date for leave requests |
| `to_date` | `DATE` | NO | — | to date for leave requests |
| `days_count` | `DECIMAL(4,1)` | NO | — | days count for leave requests |
| `reason` | `TEXT` | NO | — | reason for leave requests |
| `status` | `ENUM('Pending', 'Approved', 'Rejected')` | NO | — | Current workflow status |
| `approved_by_staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | approved by staff id for leave requests |
| `decision_note` | `VARCHAR(255)` | YES | — | decision note for leave requests |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `fines`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | Linked staff member ID |
| `rule_code` | `VARCHAR(32)` | NO | — | rule code for fines |
| `reason` | `VARCHAR(255)` | NO | — | reason for fines |
| `amount` | `DECIMAL(12,2)` | NO | — | Monetary amount in INR |
| `fine_date` | `DATE` | NO | — | fine date for fines |
| `status` | `ENUM('Proposed', 'Approved', 'Waived')` | NO | — | Current workflow status |
| `dispute_reason` | `TEXT` | YES | — | dispute reason for fines |
| `dispute_status` | `ENUM('Open', 'Upheld', 'Waived')` | YES | — | dispute status for fines |
| `approved_by_staff_id` | `BIGINT UNSIGNED` | YES | FK → `staff(id)` | approved by staff id for fines |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `payroll`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | NO | UQ, FK → `staff(id)` | Linked staff member ID |
| `payroll_month` | `CHAR(7)` | NO | UQ | payroll month for payroll |
| `base_salary` | `DECIMAL(12,2)` | NO | — | base salary for payroll |
| `incentive_amount` | `DECIMAL(12,2)` | NO | — | incentive amount for payroll |
| `pf_amount` | `DECIMAL(12,2)` | NO | — | pf amount for payroll |
| `fines_total` | `DECIMAL(12,2)` | NO | — | fines total for payroll |
| `lop_days` | `DECIMAL(4,1)` | NO | — | lop days for payroll |
| `lop_amount` | `DECIMAL(12,2)` | NO | — | lop amount for payroll |
| `net_pay` | `DECIMAL(12,2)` | NO | — | net pay for payroll |
| `status` | `ENUM('Draft', 'Issued', 'Paid')` | NO | — | Current workflow status |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## `field_gps_logs`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `branch_id` | `BIGINT UNSIGNED` | NO | FK → `branches(id)` | Branch scope foreign key |
| `staff_id` | `BIGINT UNSIGNED` | NO | FK → `staff(id)` | Linked staff member ID |
| `latitude` | `DECIMAL(10,7)` | NO | — | latitude for field gps logs |
| `longitude` | `DECIMAL(10,7)` | NO | — | longitude for field gps logs |
| `place` | `VARCHAR(200)` | YES | — | place for field gps logs |
| `purpose` | `VARCHAR(200)` | YES | — | purpose for field gps logs |
| `recorded_at` | `DATETIME` | NO | — | recorded at for field gps logs |

## `settings`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `setting_key` | `VARCHAR(80)` | NO | — | setting key for settings |
| `setting_value` | `JSON` | NO | — | setting value for settings |
| `description` | `VARCHAR(255)` | YES | — | description for settings |
| `updated_at` | `DATETIME` | NO | — | Last update timestamp |

## `audit_logs`

| Column | Type | Null | Key | Purpose |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NO | PK | Surrogate primary key |
| `user_id` | `BIGINT UNSIGNED` | YES | FK → `users(id)` | Linked user account ID |
| `branch_id` | `BIGINT UNSIGNED` | YES | FK → `branches(id)` | Branch scope foreign key |
| `action` | `VARCHAR(120)` | NO | — | action for audit logs |
| `entity_name` | `VARCHAR(64)` | NO | — | entity name for audit logs |
| `entity_id` | `VARCHAR(64)` | YES | — | entity id for audit logs |
| `details` | `JSON` | YES | — | details for audit logs |
| `created_at` | `DATETIME` | NO | — | Record creation timestamp |

## Reporting Views

- `v_student_fee_balance`
