-- ============================================================================
-- ARROW Institute ERP - Complete Production MySQL 8.0 Schema
-- Character Set : utf8mb4 / utf8mb4_unicode_ci
-- Engine        : InnoDB
-- Notes         :
--   * Columns/tables not present in ARROW_Institute_ERP.html are marked -- EXTRA
--   * All foreign keys use ON UPDATE CASCADE ON DELETE RESTRICT
--   * Money columns use DECIMAL(12,2); percentages DECIMAL(5,2); GPS DECIMAL(10,7)
-- ============================================================================

DROP DATABASE IF EXISTS arrow_erp;
CREATE DATABASE arrow_erp
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE arrow_erp;

SET NAMES utf8mb4;

-- ============================================================================
-- MODULE 1: CORE & SECURITY
-- ============================================================================

CREATE TABLE branches (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code              VARCHAR(16) NOT NULL,
  name              VARCHAR(120) NOT NULL,
  address           VARCHAR(255) NULL,
  city              VARCHAR(100) NULL,
  phone             VARCHAR(20) NULL,
  latitude          DECIMAL(10,7) NULL,
  longitude         DECIMAL(10,7) NULL,
  geofence_radius_m INT UNSIGNED NOT NULL DEFAULT 250, -- EXTRA
  id_card_address   VARCHAR(255) NULL,
  cash_start_date   DATE NULL,
  syllabus_base_date DATE NULL,
  is_active         TINYINT(1) NOT NULL DEFAULT 1,
  created_by        BIGINT UNSIGNED NULL, -- EXTRA
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at        DATETIME NULL, -- EXTRA
  UNIQUE KEY uq_branches_code (code),
  KEY idx_branches_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE roles (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code        VARCHAR(32) NOT NULL,
  name        VARCHAR(80) NOT NULL,
  scope       ENUM('all_branches', 'one_branch', 'own_classes', 'own') NOT NULL,
  description VARCHAR(255) NULL, -- EXTRA
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_roles_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE modules (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code        VARCHAR(48) NOT NULL,
  name        VARCHAR(120) NOT NULL,
  nav_group   VARCHAR(64) NULL,
  parent_code VARCHAR(48) NULL, -- EXTRA: hub grouping (mk / bld)
  sort_order  INT UNSIGNED NOT NULL DEFAULT 0, -- EXTRA
  is_active   TINYINT(1) NOT NULL DEFAULT 1, -- EXTRA
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_modules_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE permissions (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  module_id   BIGINT UNSIGNED NOT NULL,
  action      ENUM('view', 'create', 'edit', 'delete', 'approve', 'export') NOT NULL,
  description VARCHAR(255) NULL, -- EXTRA
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_permissions_module_action (module_id, action),
  CONSTRAINT fk_permissions_module FOREIGN KEY (module_id) REFERENCES modules(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE role_permissions (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  role_id       BIGINT UNSIGNED NOT NULL,
  permission_id BIGINT UNSIGNED NOT NULL,
  access_scope  ENUM('all', 'branch', 'own', 'marketing_only') NOT NULL DEFAULT 'branch', -- EXTRA
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_role_permissions (role_id, permission_id),
  CONSTRAINT fk_role_permissions_role FOREIGN KEY (role_id) REFERENCES roles(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_role_permissions_perm FOREIGN KEY (permission_id) REFERENCES permissions(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE users (
  id                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username           VARCHAR(80) NOT NULL, -- EXTRA
  email              VARCHAR(160) NULL,
  phone              VARCHAR(20) NULL,
  password_hash      VARCHAR(255) NOT NULL, -- EXTRA
  role_id            BIGINT UNSIGNED NOT NULL,
  branch_id          BIGINT UNSIGNED NULL,
  staff_id           BIGINT UNSIGNED NULL,
  student_id         BIGINT UNSIGNED NULL, -- EXTRA: syncs student role login to students table
  is_active          TINYINT(1) NOT NULL DEFAULT 1, -- EXTRA
  must_change_password TINYINT(1) NOT NULL DEFAULT 0, -- EXTRA
  last_login_at      DATETIME NULL, -- EXTRA
  failed_attempts    INT UNSIGNED NOT NULL DEFAULT 0, -- EXTRA
  locked_until       DATETIME NULL, -- EXTRA
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at         DATETIME NULL, -- EXTRA
  UNIQUE KEY uq_users_username (username),
  UNIQUE KEY uq_users_email (email),
  UNIQUE KEY uq_users_staff (staff_id),
  UNIQUE KEY uq_users_student (student_id),
  KEY idx_users_branch (branch_id),
  KEY idx_users_role (role_id),
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_users_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE branches
  ADD CONSTRAINT fk_branches_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT;

CREATE TABLE user_sessions (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id       BIGINT UNSIGNED NOT NULL,
  token_hash    CHAR(64) NOT NULL, -- EXTRA
  user_agent    VARCHAR(512) NULL, -- EXTRA
  ip            VARCHAR(45) NULL, -- EXTRA
  expires_at    DATETIME NOT NULL, -- EXTRA
  revoked_at    DATETIME NULL, -- EXTRA
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_sessions_token (token_hash),
  KEY idx_user_sessions_user (user_id, revoked_at),
  CONSTRAINT fk_user_sessions_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE audit_logs (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NULL,
  role_id     BIGINT UNSIGNED NULL,
  branch_id   BIGINT UNSIGNED NULL, -- EXTRA
  action      VARCHAR(120) NOT NULL,
  entity_type VARCHAR(64) NOT NULL,
  entity_id   VARCHAR(64) NULL,
  old_value   JSON NULL, -- EXTRA
  new_value   JSON NULL, -- EXTRA
  ip          VARCHAR(45) NULL, -- EXTRA
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_audit_logs_branch_date (branch_id, created_at),
  KEY idx_audit_logs_user_date (user_id, created_at),
  KEY idx_audit_logs_entity (entity_type, entity_id),
  CONSTRAINT fk_audit_logs_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_audit_logs_role FOREIGN KEY (role_id) REFERENCES roles(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_audit_logs_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE attachments (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id    BIGINT UNSIGNED NULL, -- EXTRA
  owner_type   VARCHAR(64) NOT NULL,
  owner_id     BIGINT UNSIGNED NOT NULL,
  file_name    VARCHAR(255) NOT NULL,
  mime_type    VARCHAR(100) NOT NULL,
  size_bytes   BIGINT UNSIGNED NOT NULL DEFAULT 0,
  storage_path VARCHAR(512) NOT NULL,
  uploaded_by  BIGINT UNSIGNED NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at   DATETIME NULL, -- EXTRA
  KEY idx_attachments_branch (branch_id),
  KEY idx_attachments_owner (owner_type, owner_id),
  CONSTRAINT fk_attachments_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_attachments_uploaded_by FOREIGN KEY (uploaded_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE document_sequences (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id   BIGINT UNSIGNED NOT NULL,
  doc_type    ENUM('receipt', 'student_code', 'employee_code', 'admission_no', 'id_card_no') NOT NULL,
  prefix      VARCHAR(24) NOT NULL,
  next_number INT UNSIGNED NOT NULL DEFAULT 1,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_document_sequences_branch_type (branch_id, doc_type),
  KEY idx_document_sequences_branch (branch_id),
  CONSTRAINT fk_document_sequences_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE system_settings (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  scope       ENUM('global', 'branch') NOT NULL DEFAULT 'global',
  branch_id   BIGINT UNSIGNED NULL,
  branch_key  BIGINT UNSIGNED NOT NULL DEFAULT 0, -- EXTRA: 0 when global (branch_id IS NULL), else branch_id
  setting_key VARCHAR(80) NOT NULL,
  setting_val JSON NOT NULL,
  data_type   ENUM('number', 'boolean', 'string', 'json', 'date') NOT NULL DEFAULT 'string',
  updated_by  BIGINT UNSIGNED NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_system_settings_scope_key (scope, branch_key, setting_key),
  KEY idx_system_settings_branch (branch_id),
  CONSTRAINT fk_system_settings_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_system_settings_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 2: MASTER DATA (LOOKUP & CONFIGURATION TABLES)
-- ============================================================================

CREATE TABLE departments (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(100) NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_departments_code (code),
  UNIQUE KEY uq_departments_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE designations (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  department_id BIGINT UNSIGNED NULL,
  code          VARCHAR(32) NOT NULL,
  name          VARCHAR(120) NOT NULL,
  is_active     TINYINT(1) NOT NULL DEFAULT 1,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_designations_code (code),
  UNIQUE KEY uq_designations_dept_name (department_id, name),
  CONSTRAINT fk_designations_department FOREIGN KEY (department_id) REFERENCES departments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE universities (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(120) NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_universities_code (code),
  UNIQUE KEY uq_universities_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE courses (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code           VARCHAR(32) NOT NULL,
  name           VARCHAR(150) NOT NULL,
  department_id  BIGINT UNSIGNED NOT NULL,
  duration_years TINYINT UNSIGNED NOT NULL,
  is_active      TINYINT(1) NOT NULL DEFAULT 1,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_courses_code (code),
  UNIQUE KEY uq_courses_name (name),
  CONSTRAINT chk_courses_years CHECK (duration_years BETWEEN 1 AND 6),
  CONSTRAINT fk_courses_department FOREIGN KEY (department_id) REFERENCES departments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE course_universities (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  course_id     BIGINT UNSIGNED NOT NULL,
  university_id BIGINT UNSIGNED NOT NULL,
  is_default    TINYINT(1) NOT NULL DEFAULT 0, -- EXTRA
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_course_universities (course_id, university_id),
  CONSTRAINT fk_cu_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cu_university FOREIGN KEY (university_id) REFERENCES universities(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE academic_years (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(16) NOT NULL,
  label      VARCHAR(64) NOT NULL,
  start_date DATE NOT NULL,
  end_date   DATE NOT NULL,
  is_current TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_academic_years_code (code),
  CONSTRAINT chk_academic_years_dates CHECK (end_date >= start_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE semesters (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  course_id  BIGINT UNSIGNED NOT NULL,
  year_no    TINYINT UNSIGNED NOT NULL,
  sem_no     TINYINT UNSIGNED NOT NULL,
  parity     ENUM('odd', 'even') NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_semesters_course_sem (course_id, year_no, sem_no),
  CONSTRAINT chk_semesters_no CHECK (year_no >= 1 AND sem_no >= 1),
  CONSTRAINT fk_semesters_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE subjects (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  course_id    BIGINT UNSIGNED NOT NULL,
  year_no      TINYINT UNSIGNED NOT NULL,
  sem_no       TINYINT UNSIGNED NULL,
  code         VARCHAR(32) NOT NULL,
  name         VARCHAR(150) NOT NULL,
  subject_type ENUM('Theory', 'Practical', 'Both') NOT NULL DEFAULT 'Both',
  is_active    TINYINT(1) NOT NULL DEFAULT 1,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_subjects_code (course_id, year_no, code),
  KEY idx_subjects_name (name),
  CONSTRAINT fk_subjects_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE fee_types (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(80) NOT NULL,
  applies_to ENUM('all', 'first_year', 'final_year', 'per_semester', 'ad_hoc') NOT NULL DEFAULT 'all',
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_fee_types_code (code),
  UNIQUE KEY uq_fee_types_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE course_fee_structures (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  course_id        BIGINT UNSIGNED NOT NULL,
  academic_year_id BIGINT UNSIGNED NOT NULL,
  fee_type_id      BIGINT UNSIGNED NOT NULL,
  amount           DECIMAL(12,2) NOT NULL,
  applies_per      ENUM('year', 'semester', 'one_time', 'final_year') NOT NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cfs (course_id, academic_year_id, fee_type_id),
  CONSTRAINT chk_cfs_amount CHECK (amount >= 0),
  CONSTRAINT fk_cfs_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cfs_ay FOREIGN KEY (academic_year_id) REFERENCES academic_years(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cfs_fee_type FOREIGN KEY (fee_type_id) REFERENCES fee_types(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE payment_modes (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(64) NOT NULL,
  is_online  TINYINT(1) NOT NULL DEFAULT 0,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_payment_modes_code (code),
  UNIQUE KEY uq_payment_modes_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE expense_categories (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code             VARCHAR(32) NOT NULL,
  name             VARCHAR(80) NOT NULL,
  is_bank_transfer TINYINT(1) NOT NULL DEFAULT 0,
  is_budgetable    TINYINT(1) NOT NULL DEFAULT 1,
  is_active        TINYINT(1) NOT NULL DEFAULT 1,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_expense_categories_code (code),
  UNIQUE KEY uq_expense_categories_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE lead_sources (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(64) NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_lead_sources_code (code),
  UNIQUE KEY uq_lead_sources_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE lead_statuses (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code        VARCHAR(32) NOT NULL,
  name        VARCHAR(64) NOT NULL,
  sort_order  INT UNSIGNED NOT NULL DEFAULT 0,
  is_terminal TINYINT(1) NOT NULL DEFAULT 0,
  is_active   TINYINT(1) NOT NULL DEFAULT 1,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_lead_statuses_code (code),
  UNIQUE KEY uq_lead_statuses_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE leave_types (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(64) NOT NULL,
  is_paid    TINYINT(1) NOT NULL DEFAULT 1,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_leave_types_code (code),
  UNIQUE KEY uq_leave_types_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE lookup_types (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code        VARCHAR(48) NOT NULL,
  name        VARCHAR(100) NOT NULL,
  description VARCHAR(255) NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_lookup_types_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE lookup_values (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  lookup_type_id BIGINT UNSIGNED NOT NULL,
  code           VARCHAR(48) NOT NULL,
  label          VARCHAR(120) NOT NULL,
  sort_order     INT UNSIGNED NOT NULL DEFAULT 0,
  is_active      TINYINT(1) NOT NULL DEFAULT 1,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_lookup_values_type_code (lookup_type_id, code),
  CONSTRAINT fk_lookup_values_type FOREIGN KEY (lookup_type_id) REFERENCES lookup_types(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE holidays (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id    BIGINT UNSIGNED NULL,
  branch_key   BIGINT UNSIGNED NOT NULL DEFAULT 0, -- EXTRA: 0 when institute-wide (branch_id IS NULL), else branch_id
  holiday_date DATE NOT NULL,
  name         VARCHAR(120) NOT NULL,
  created_by   BIGINT UNSIGNED NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_holidays_branch_date (branch_key, holiday_date),
  KEY idx_holidays_branch (branch_id),
  CONSTRAINT fk_holidays_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_holidays_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE message_templates (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(100) NOT NULL,
  kind       VARCHAR(64) NOT NULL,
  body       TEXT NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  updated_by BIGINT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_message_templates_code (code),
  CONSTRAINT fk_message_templates_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE id_card_settings (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id  BIGINT UNSIGNED NOT NULL,
  subtitle   VARCHAR(160) NOT NULL DEFAULT 'Hotel Management & Paramedical',
  address    VARCHAR(255) NULL,
  updated_by BIGINT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_id_card_settings_branch (branch_id),
  KEY idx_id_card_settings_branch (branch_id),
  CONSTRAINT fk_id_card_settings_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_id_card_settings_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 3: STAFF & HR
-- ============================================================================

CREATE TABLE staff (
  id                       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  employee_code            VARCHAR(32) NOT NULL, -- EXTRA
  user_id                  BIGINT UNSIGNED NULL,
  name                     VARCHAR(120) NOT NULL,
  phone                    VARCHAR(20) NOT NULL,
  email                    VARCHAR(160) NULL,
  dob                      DATE NULL, -- EXTRA
  gender                   ENUM('Male', 'Female', 'Other') NULL, -- EXTRA
  address                  VARCHAR(255) NULL, -- EXTRA
  department_id            BIGINT UNSIGNED NOT NULL,
  designation_id           BIGINT UNSIGNED NOT NULL,
  branch_id                BIGINT UNSIGNED NULL, -- NULL only for Owner
  is_marketing             TINYINT(1) NOT NULL DEFAULT 0,
  joined_on                DATE NOT NULL,
  base_salary              DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  pf_applicable            TINYINT(1) NOT NULL DEFAULT 1, -- EXTRA
  monthly_admission_target INT UNSIGNED NOT NULL DEFAULT 0,
  status                   ENUM('Active', 'Inactive', 'Resigned') NOT NULL DEFAULT 'Active',
  created_by               BIGINT UNSIGNED NULL,
  created_at               DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at               DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at               DATETIME NULL,
  UNIQUE KEY uq_staff_employee_code (employee_code),
  UNIQUE KEY uq_staff_user (user_id),
  KEY idx_staff_branch_status (branch_id, status),
  KEY idx_staff_dept (department_id),
  CONSTRAINT chk_staff_salary CHECK (base_salary >= 0),
  CONSTRAINT fk_staff_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_staff_dept FOREIGN KEY (department_id) REFERENCES departments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_staff_desig FOREIGN KEY (designation_id) REFERENCES designations(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_staff_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_staff_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE users
  ADD CONSTRAINT fk_users_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT;

CREATE TABLE staff_subject_assignments (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id        BIGINT UNSIGNED NOT NULL, -- EXTRA
  staff_id         BIGINT UNSIGNED NOT NULL,
  course_id        BIGINT UNSIGNED NOT NULL,
  university_id    BIGINT UNSIGNED NOT NULL,
  academic_year_id BIGINT UNSIGNED NOT NULL,
  year_no          TINYINT UNSIGNED NOT NULL,
  subject_id       BIGINT UNSIGNED NOT NULL,
  created_by       BIGINT UNSIGNED NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_ssa (staff_id, course_id, university_id, academic_year_id, year_no, subject_id),
  KEY idx_ssa_branch_staff (branch_id, staff_id),
  CONSTRAINT fk_ssa_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ssa_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ssa_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ssa_uni FOREIGN KEY (university_id) REFERENCES universities(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ssa_ay FOREIGN KEY (academic_year_id) REFERENCES academic_years(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ssa_subject FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ssa_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE staff_attendance (
  id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id       BIGINT UNSIGNED NOT NULL,
  staff_id        BIGINT UNSIGNED NOT NULL,
  attendance_date DATE NOT NULL,
  status          ENUM('Present', 'Absent', 'Half day', 'Field visit') NOT NULL DEFAULT 'Present',
  check_in        TIME NULL,
  check_out       TIME NULL,
  source          ENUM('self_checkin', 'accountant', 'head', 'system') NOT NULL DEFAULT 'accountant',
  created_by      BIGINT UNSIGNED NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_staff_attendance_day (staff_id, attendance_date),
  KEY idx_staff_attendance_branch_date (branch_id, attendance_date),
  CONSTRAINT chk_staff_att_times CHECK (check_out IS NULL OR check_in IS NULL OR check_out > check_in),
  CONSTRAINT fk_staff_att_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_staff_att_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_staff_att_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE leave_requests (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL,
  staff_id      BIGINT UNSIGNED NOT NULL,
  leave_type_id BIGINT UNSIGNED NOT NULL,
  from_date     DATE NOT NULL,
  to_date       DATE NOT NULL,
  days_count    DECIMAL(4,1) NOT NULL,
  reason        TEXT NOT NULL,
  status        ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
  decision_note VARCHAR(255) NULL,
  decided_by    BIGINT UNSIGNED NULL,
  decided_at    DATETIME NULL,
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at    DATETIME NULL,
  KEY idx_leave_requests_branch_status (branch_id, status),
  KEY idx_leave_requests_staff_dates (staff_id, from_date, to_date),
  CONSTRAINT chk_leave_dates CHECK (to_date >= from_date),
  CONSTRAINT chk_leave_days CHECK (days_count > 0),
  CONSTRAINT fk_leave_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leave_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leave_type FOREIGN KEY (leave_type_id) REFERENCES leave_types(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leave_decided_by FOREIGN KEY (decided_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leave_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE leave_balances (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL, -- EXTRA
  staff_id      BIGINT UNSIGNED NOT NULL,
  leave_type_id BIGINT UNSIGNED NOT NULL,
  year_no       SMALLINT UNSIGNED NOT NULL,
  entitled_days DECIMAL(4,1) NOT NULL DEFAULT 0.0,
  used_days     DECIMAL(4,1) NOT NULL DEFAULT 0.0,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_leave_balances (staff_id, leave_type_id, year_no),
  KEY idx_leave_balances_branch (branch_id),
  CONSTRAINT chk_leave_bal_nonneg CHECK (entitled_days >= 0 AND used_days >= 0),
  CONSTRAINT fk_lb_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lb_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lb_type FOREIGN KEY (leave_type_id) REFERENCES leave_types(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE tasks (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  staff_id            BIGINT UNSIGNED NOT NULL,
  category_id         BIGINT UNSIGNED NOT NULL,
  priority_id         BIGINT UNSIGNED NOT NULL,
  title               VARCHAR(200) NOT NULL,
  due_date            DATE NOT NULL,
  assigned_by         BIGINT UNSIGNED NULL,
  is_done             TINYINT(1) NOT NULL DEFAULT 0,
  done_on             DATE NULL,
  proof_attachment_id BIGINT UNSIGNED NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at          DATETIME NULL,
  KEY idx_tasks_branch_date (branch_id, due_date),
  KEY idx_tasks_staff_done (staff_id, is_done, due_date),
  CONSTRAINT fk_tasks_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_cat FOREIGN KEY (category_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_prio FOREIGN KEY (priority_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_assigned_by FOREIGN KEY (assigned_by) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE staff_requests (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  staff_id            BIGINT UNSIGNED NOT NULL,
  kind                ENUM('Need', 'Complaint') NOT NULL,
  title               VARCHAR(200) NOT NULL,
  details             TEXT NOT NULL,
  send_to             ENUM('HO', 'Both') NOT NULL DEFAULT 'HO',
  status              ENUM('Open', 'Seen', 'Resolved', 'Closed') NOT NULL DEFAULT 'Open',
  proof_attachment_id BIGINT UNSIGNED NULL,
  reply_text          TEXT NULL,
  replied_by          BIGINT UNSIGNED NULL,
  replied_at          DATETIME NULL,
  request_date        DATE NOT NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at          DATETIME NULL,
  KEY idx_staff_requests_branch_status (branch_id, status),
  KEY idx_staff_requests_staff (staff_id),
  CONSTRAINT fk_sr_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sr_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sr_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sr_replied_by FOREIGN KEY (replied_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sr_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE issues (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id   BIGINT UNSIGNED NOT NULL,
  title       VARCHAR(200) NOT NULL,
  category_id BIGINT UNSIGNED NOT NULL,
  priority_id BIGINT UNSIGNED NOT NULL,
  status      ENUM('Open', 'In progress', 'Resolved') NOT NULL DEFAULT 'Open',
  raised_by   BIGINT UNSIGNED NOT NULL,
  issue_date  DATE NOT NULL,
  resolved_at DATETIME NULL, -- EXTRA
  created_by  BIGINT UNSIGNED NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at  DATETIME NULL,
  KEY idx_issues_branch_status (branch_id, status),
  CONSTRAINT fk_issues_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_issues_cat FOREIGN KEY (category_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_issues_prio FOREIGN KEY (priority_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_issues_raised_by FOREIGN KEY (raised_by) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_issues_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 4: PAYROLL, KPI, INCREMENTS, INCENTIVES & SOP
-- ============================================================================

CREATE TABLE payroll_runs (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL,
  payroll_month CHAR(7) NOT NULL, -- YYYY-MM
  status        ENUM('Draft', 'Finalized', 'Paid') NOT NULL DEFAULT 'Draft',
  generated_by  BIGINT UNSIGNED NULL,
  finalized_at  DATETIME NULL,
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_payroll_runs_branch_month (branch_id, payroll_month),
  KEY idx_payroll_runs_branch (branch_id),
  CONSTRAINT fk_pr_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pr_gen_by FOREIGN KEY (generated_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pr_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE payslips (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL, -- EXTRA
  payroll_run_id BIGINT UNSIGNED NOT NULL,
  staff_id       BIGINT UNSIGNED NOT NULL,
  payroll_month  CHAR(7) NOT NULL,
  base_salary    DECIMAL(12,2) NOT NULL,
  working_days   TINYINT UNSIGNED NOT NULL,
  lop_days       DECIMAL(4,1) NOT NULL DEFAULT 0.0,
  lop_amount     DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  pf_amount      DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  fines_total    DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  incentive      DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  net_pay        DECIMAL(12,2) NOT NULL,
  status         ENUM('Draft', 'Issued', 'Paid') NOT NULL DEFAULT 'Draft',
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_payslips_run_staff (payroll_run_id, staff_id),
  KEY idx_payslips_branch_month (branch_id, payroll_month),
  KEY idx_payslips_staff (staff_id),
  CONSTRAINT chk_payslips_amounts CHECK (
    base_salary >= 0 AND lop_days >= 0 AND lop_amount >= 0 AND pf_amount >= 0 AND fines_total >= 0 AND incentive >= 0 AND net_pay >= 0
  ),
  CONSTRAINT fk_ps_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ps_run FOREIGN KEY (payroll_run_id) REFERENCES payroll_runs(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ps_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ps_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE kpi_components (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  role_group ENUM('teacher', 'marketing', 'accountant', 'admin', 'head') NOT NULL,
  code       VARCHAR(48) NOT NULL,
  name       VARCHAR(120) NOT NULL,
  weight     DECIMAL(5,2) NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_kpi_comp (role_group, code),
  CONSTRAINT chk_kpi_weight CHECK (weight >= 0 AND weight <= 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE kpi_scores (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id    BIGINT UNSIGNED NOT NULL, -- EXTRA
  staff_id     BIGINT UNSIGNED NOT NULL,
  period_ym    CHAR(7) NOT NULL,
  raw_score    DECIMAL(5,2) NOT NULL,
  fine_penalty DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  total_score  DECIMAL(5,2) NOT NULL,
  created_by   BIGINT UNSIGNED NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_kpi_scores_staff_period (staff_id, period_ym),
  KEY idx_kpi_scores_branch_period (branch_id, period_ym),
  CONSTRAINT chk_kpi_scores_range CHECK (total_score >= 0 AND total_score <= 100 AND fine_penalty >= 0),
  CONSTRAINT fk_ks_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ks_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ks_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE kpi_score_details (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  kpi_score_id     BIGINT UNSIGNED NOT NULL,
  kpi_component_id BIGINT UNSIGNED NOT NULL,
  raw_percent      DECIMAL(5,2) NOT NULL,
  weighted_score   DECIMAL(5,2) NOT NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_ksd (kpi_score_id, kpi_component_id),
  CONSTRAINT chk_ksd_pct CHECK (raw_percent >= 0 AND raw_percent <= 100 AND weighted_score >= 0),
  CONSTRAINT fk_ksd_score FOREIGN KEY (kpi_score_id) REFERENCES kpi_scores(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ksd_comp FOREIGN KEY (kpi_component_id) REFERENCES kpi_components(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE increment_tiers (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  min_score   DECIMAL(5,2) NOT NULL,
  pct         DECIMAL(5,2) NOT NULL,
  min_service_months TINYINT UNSIGNED NOT NULL DEFAULT 6,
  is_active   TINYINT(1) NOT NULL DEFAULT 1,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_increment_tiers_min (min_score),
  CONSTRAINT chk_inc_tiers CHECK (min_score >= 0 AND min_score <= 100 AND pct >= 0 AND pct <= 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE incentive_rules (
  id                    BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code                  VARCHAR(32) NOT NULL,
  top_kpi_threshold     DECIMAL(5,2) NOT NULL DEFAULT 90.00,
  top_salary_pct        DECIMAL(5,2) NOT NULL DEFAULT 10.00,
  mid_kpi_threshold     DECIMAL(5,2) NOT NULL DEFAULT 80.00,
  mid_salary_pct        DECIMAL(5,2) NOT NULL DEFAULT 5.00,
  per_admission_amount  DECIMAL(12,2) NOT NULL DEFAULT 1000.00,
  target_beat_bonus     DECIMAL(12,2) NOT NULL DEFAULT 2000.00,
  is_active             TINYINT(1) NOT NULL DEFAULT 1,
  created_at            DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at            DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_incentive_rules_code (code),
  CONSTRAINT chk_inc_rules CHECK (
    top_salary_pct >= 0 AND mid_salary_pct >= 0 AND per_admission_amount >= 0 AND target_beat_bonus >= 0
  )
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE staff_decisions (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL, -- EXTRA
  staff_id      BIGINT UNSIGNED NOT NULL,
  decision_type ENUM('Increment', 'Incentive') NOT NULL,
  period_label  VARCHAR(16) NOT NULL, -- YYYY or YYYY-MM
  pct           DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  amount        DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  new_salary    DECIMAL(12,2) NULL,
  status        ENUM('Approved', 'Held', 'Rejected') NOT NULL,
  decided_by    BIGINT UNSIGNED NOT NULL,
  decided_at    DATE NOT NULL,
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_staff_decisions (staff_id, decision_type, period_label),
  KEY idx_staff_decisions_branch (branch_id, period_label),
  CONSTRAINT chk_sd_amounts CHECK (pct >= 0 AND amount >= 0 AND (new_salary IS NULL OR new_salary >= 0)),
  CONSTRAINT fk_sd_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sd_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sd_decided_by FOREIGN KEY (decided_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sd_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE sop_rules (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code       VARCHAR(32) NOT NULL,
  name       VARCHAR(255) NOT NULL,
  amount     DECIMAL(12,2) NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_sop_rules_code (code),
  CONSTRAINT chk_sop_amount CHECK (amount >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE fines (
  id                   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id            BIGINT UNSIGNED NOT NULL,
  staff_id             BIGINT UNSIGNED NOT NULL,
  sop_rule_id          BIGINT UNSIGNED NOT NULL,
  sop_key              VARCHAR(120) NULL,
  reason               VARCHAR(255) NOT NULL,
  amount               DECIMAL(12,2) NOT NULL,
  fine_date            DATE NOT NULL,
  status               ENUM('Proposed', 'Approved', 'Rejected', 'Disputed', 'Waived') NOT NULL DEFAULT 'Proposed',
  auto_generated       TINYINT(1) NOT NULL DEFAULT 1,
  approved_by          BIGINT UNSIGNED NULL,
  dispute_reason       TEXT NULL,
  dispute_proof_id     BIGINT UNSIGNED NULL,
  disputed_at          DATETIME NULL,
  dispute_status       ENUM('Open', 'Upheld', 'Waived') NULL,
  resolved_by          BIGINT UNSIGNED NULL,
  resolved_at          DATETIME NULL,
  created_by           BIGINT UNSIGNED NULL,
  created_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_fines_sop_key (sop_key),
  KEY idx_fines_branch_status (branch_id, status, fine_date),
  KEY idx_fines_staff_date (staff_id, fine_date),
  CONSTRAINT chk_fines_amount CHECK (amount >= 0),
  CONSTRAINT fk_fines_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fines_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fines_rule FOREIGN KEY (sop_rule_id) REFERENCES sop_rules(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fines_approved_by FOREIGN KEY (approved_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fines_dispute_proof FOREIGN KEY (dispute_proof_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fines_resolved_by FOREIGN KEY (resolved_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fines_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE branch_rent_payments (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL,
  rent_month    CHAR(7) NOT NULL,
  building_name VARCHAR(150) NOT NULL,
  landlord_name VARCHAR(120) NULL,
  amount        DECIMAL(12,2) NOT NULL,
  due_date      DATE NULL,
  status        ENUM('Due', 'Paid') NOT NULL DEFAULT 'Due',
  paid_on       DATE NULL, -- EXTRA
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at    DATETIME NULL,
  KEY idx_brp_branch_month (branch_id, rent_month),
  CONSTRAINT chk_brp_amount CHECK (amount >= 0),
  CONSTRAINT fk_brp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_brp_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 5: STUDENTS & ADMISSIONS
-- ============================================================================

CREATE TABLE students (
  id                      BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  student_code            VARCHAR(32) NOT NULL,
  admission_no            VARCHAR(32) NULL,
  user_id                 BIGINT UNSIGNED NULL, -- EXTRA: links student user account
  name                    VARCHAR(120) NOT NULL,
  dob                     DATE NULL,
  gender                  ENUM('Male', 'Female', 'Other') NULL,
  blood_group_id          BIGINT UNSIGNED NULL,
  religion_id             BIGINT UNSIGNED NULL,
  caste                   VARCHAR(64) NULL,
  aadhar_number           CHAR(12) NULL,
  phone                   VARCHAR(20) NOT NULL,
  parent_name             VARCHAR(120) NULL,
  parent_phone            VARCHAR(20) NULL,
  father_occupation       VARCHAR(100) NULL,
  mother_name             VARCHAR(120) NULL,
  mother_occupation       VARCHAR(100) NULL,
  email                   VARCHAR(160) NULL,
  address                 TEXT NULL,
  school_name             VARCHAR(150) NULL,
  education_qualification VARCHAR(100) NULL,
  photo_attachment_id     BIGINT UNSIGNED NULL,
  signature_attachment_id BIGINT UNSIGNED NULL,
  branch_id               BIGINT UNSIGNED NOT NULL,
  course_id               BIGINT UNSIGNED NOT NULL,
  university_id           BIGINT UNSIGNED NOT NULL,
  current_year            TINYINT UNSIGNED NOT NULL DEFAULT 1,
  from_semester           TINYINT UNSIGNED NOT NULL DEFAULT 1,
  admission_date          DATE NOT NULL,
  marks_avg               DECIMAL(5,2) NULL,
  marks_updated_on        DATE NULL,
  status                  ENUM('Active', 'Dropped', 'Completed') NOT NULL DEFAULT 'Active',
  lead_id                 BIGINT UNSIGNED NULL,
  created_by              BIGINT UNSIGNED NULL,
  created_at              DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at              DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at              DATETIME NULL,
  UNIQUE KEY uq_students_code (student_code),
  UNIQUE KEY uq_students_adm_no (admission_no),
  UNIQUE KEY uq_students_user (user_id),
  KEY idx_students_branch_course (branch_id, course_id, current_year),
  KEY idx_students_phone (phone),
  CONSTRAINT chk_students_marks CHECK (marks_avg IS NULL OR (marks_avg >= 0 AND marks_avg <= 100)),
  CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_blood FOREIGN KEY (blood_group_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_religion FOREIGN KEY (religion_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_photo FOREIGN KEY (photo_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_sign FOREIGN KEY (signature_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_uni FOREIGN KEY (university_id) REFERENCES universities(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_students_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE users
  ADD CONSTRAINT fk_users_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT;

CREATE TABLE student_enrollments (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id        BIGINT UNSIGNED NOT NULL, -- EXTRA
  student_id       BIGINT UNSIGNED NOT NULL,
  academic_year_id BIGINT UNSIGNED NOT NULL,
  year_no          TINYINT UNSIGNED NOT NULL,
  status           ENUM('Active', 'Promoted', 'Dropped', 'Completed') NOT NULL DEFAULT 'Active',
  created_by       BIGINT UNSIGNED NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_student_enrollments (student_id, academic_year_id),
  KEY idx_se_branch (branch_id),
  CONSTRAINT fk_se_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_se_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_se_ay FOREIGN KEY (academic_year_id) REFERENCES academic_years(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_se_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE admission_applications (
  id                      BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id               BIGINT UNSIGNED NOT NULL,
  student_id              BIGINT UNSIGNED NULL,
  photo_attachment_id     BIGINT UNSIGNED NULL,
  signature_attachment_id BIGINT UNSIGNED NULL,
  applicant_name          VARCHAR(120) NOT NULL,
  gender                  ENUM('Male', 'Female', 'Other') NULL,
  dob                     DATE NULL,
  blood_group_id          BIGINT UNSIGNED NULL,
  religion_id             BIGINT UNSIGNED NULL,
  caste                   VARCHAR(64) NULL,
  aadhar_number           CHAR(12) NULL,
  course_id               BIGINT UNSIGNED NULL,
  student_phone           VARCHAR(20) NULL,
  parent_phone            VARCHAR(20) NULL,
  address                 TEXT NULL,
  father_name             VARCHAR(120) NULL,
  father_occupation       VARCHAR(100) NULL,
  mother_name             VARCHAR(120) NULL,
  mother_occupation       VARCHAR(100) NULL,
  school_name             VARCHAR(150) NULL,
  education_qualification VARCHAR(100) NULL,
  application_fee         DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  status                  ENUM('Draft', 'Submitted', 'Verified', 'Admitted', 'Rejected') NOT NULL DEFAULT 'Submitted',
  applied_on              DATE NOT NULL,
  created_by              BIGINT UNSIGNED NULL,
  created_at              DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at              DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at              DATETIME NULL,
  KEY idx_adm_app_branch_status (branch_id, status),
  KEY idx_adm_app_student (student_id),
  CONSTRAINT chk_adm_app_fee CHECK (application_fee >= 0),
  CONSTRAINT fk_aa_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_photo FOREIGN KEY (photo_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_sign FOREIGN KEY (signature_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_blood FOREIGN KEY (blood_group_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_religion FOREIGN KEY (religion_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_aa_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE student_documents (
  id                       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id                BIGINT UNSIGNED NOT NULL, -- EXTRA
  student_id               BIGINT UNSIGNED NULL,
  admission_application_id BIGINT UNSIGNED NULL, -- EXTRA
  doc_type_id              BIGINT UNSIGNED NOT NULL,
  attachment_id            BIGINT UNSIGNED NULL,
  is_submitted             TINYINT(1) NOT NULL DEFAULT 1,
  verified_by              BIGINT UNSIGNED NULL,
  verified_at              DATETIME NULL,
  created_by               BIGINT UNSIGNED NULL,
  created_at               DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at               DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_sdoc_branch (branch_id),
  KEY idx_sdoc_student (student_id),
  KEY idx_sdoc_app (admission_application_id),
  CONSTRAINT fk_sdoc_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sdoc_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sdoc_app FOREIGN KEY (admission_application_id) REFERENCES admission_applications(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sdoc_type FOREIGN KEY (doc_type_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sdoc_attach FOREIGN KEY (attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sdoc_verified_by FOREIGN KEY (verified_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sdoc_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE student_id_cards (
  id                       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id                BIGINT UNSIGNED NOT NULL, -- EXTRA
  student_id               BIGINT UNSIGNED NULL,
  admission_application_id BIGINT UNSIGNED NULL, -- EXTRA
  card_no                  VARCHAR(32) NOT NULL,
  issued_on                DATE NOT NULL,
  valid_till               DATE NULL,
  printed_on               DATE NULL,
  created_by               BIGINT UNSIGNED NULL,
  created_at               DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at               DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_student_id_cards_no (card_no),
  KEY idx_sic_branch (branch_id),
  KEY idx_sic_student (student_id),
  CONSTRAINT chk_sic_dates CHECK (valid_till IS NULL OR valid_till >= issued_on),
  CONSTRAINT fk_sic_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sic_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sic_app FOREIGN KEY (admission_application_id) REFERENCES admission_applications(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sic_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE student_queries (
  id                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id          BIGINT UNSIGNED NOT NULL,
  student_id         BIGINT UNSIGNED NOT NULL,
  category_id        BIGINT UNSIGNED NOT NULL,
  subject            VARCHAR(160) NULL,
  query_text         TEXT NOT NULL,
  raised_on          DATE NOT NULL,
  raised_by_user_id  BIGINT UNSIGNED NULL, -- EXTRA: allows student role to raise own query
  status             ENUM('Open', 'In progress', 'Resolved') NOT NULL DEFAULT 'Open',
  assigned_to        BIGINT UNSIGNED NULL,
  reply_text         TEXT NULL,
  replied_by         BIGINT UNSIGNED NULL,
  resolved_on        DATE NULL,
  created_by         BIGINT UNSIGNED NULL,
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at         DATETIME NULL,
  KEY idx_sq_branch_status (branch_id, status),
  KEY idx_sq_student (student_id),
  CONSTRAINT fk_sq_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sq_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sq_cat FOREIGN KEY (category_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sq_raised_user FOREIGN KEY (raised_by_user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sq_assigned FOREIGN KEY (assigned_to) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sq_replied_by FOREIGN KEY (replied_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sq_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE placement_partners (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NULL, -- EXTRA
  name           VARCHAR(150) NOT NULL,
  industry       VARCHAR(80) NULL,
  contact_person VARCHAR(120) NULL,
  phone          VARCHAR(20) NULL,
  city           VARCHAR(100) NULL,
  is_active      TINYINT(1) NOT NULL DEFAULT 1,
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_placement_partners_name (name),
  KEY idx_pp_branch (branch_id),
  CONSTRAINT fk_pp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pp_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE placements (
  id                   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id            BIGINT UNSIGNED NOT NULL,
  student_id           BIGINT UNSIGNED NOT NULL,
  partner_id           BIGINT UNSIGNED NULL, -- EXTRA
  kind                 ENUM('Placement', 'Training', 'Internship') NOT NULL,
  company_name         VARCHAR(150) NOT NULL,
  role_title           VARCHAR(150) NULL,
  placement_date       DATE NOT NULL,
  stipend_or_package   DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  status               ENUM('Applied', 'Selected', 'Joined', 'Completed', 'Rejected') NOT NULL DEFAULT 'Applied',
  created_by           BIGINT UNSIGNED NULL,
  created_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at           DATETIME NULL,
  KEY idx_placements_branch_status (branch_id, status),
  KEY idx_placements_student (student_id),
  CONSTRAINT chk_placements_pay CHECK (stipend_or_package >= 0),
  CONSTRAINT fk_pl_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pl_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pl_partner FOREIGN KEY (partner_id) REFERENCES placement_partners(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pl_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 6: FEES & FINANCE
-- ============================================================================

CREATE TABLE student_fee_plans (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id        BIGINT UNSIGNED NOT NULL, -- EXTRA
  student_id       BIGINT UNSIGNED NOT NULL,
  academic_year_id BIGINT UNSIGNED NOT NULL,
  fee_type_id      BIGINT UNSIGNED NOT NULL,
  semester_no      TINYINT UNSIGNED NOT NULL DEFAULT 0, -- 0 = non-semester fee
  slot_no          TINYINT UNSIGNED NOT NULL DEFAULT 0, -- 0 = non-slot, 1..4 for course fee
  due_date         DATE NULL,
  amount_due       DECIMAL(12,2) NOT NULL,
  concession       DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  created_by       BIGINT UNSIGNED NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_sfp (student_id, academic_year_id, fee_type_id, semester_no, slot_no),
  KEY idx_sfp_branch_due (branch_id, due_date),
  CONSTRAINT chk_sfp_amounts CHECK (amount_due >= 0 AND concession >= 0),
  CONSTRAINT fk_sfp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sfp_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sfp_ay FOREIGN KEY (academic_year_id) REFERENCES academic_years(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sfp_fee_type FOREIGN KEY (fee_type_id) REFERENCES fee_types(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sfp_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE fee_payments (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  receipt_no          VARCHAR(40) NOT NULL,
  payment_group_uid   VARCHAR(40) NULL,
  student_id          BIGINT UNSIGNED NOT NULL,
  fee_type_id         BIGINT UNSIGNED NOT NULL,
  semester_no         TINYINT UNSIGNED NULL,
  slot_no             TINYINT UNSIGNED NULL,
  amount              DECIMAL(12,2) NOT NULL,
  payment_mode_id     BIGINT UNSIGNED NOT NULL,
  paid_on             DATE NOT NULL,
  reference_no        VARCHAR(80) NULL,
  proof_attachment_id BIGINT UNSIGNED NULL,
  entered_by          BIGINT UNSIGNED NOT NULL,
  status              ENUM('Draft', 'Pending', 'Verified', 'Rejected') NOT NULL DEFAULT 'Draft',
  submitted_on        DATE NULL,
  verified_by         BIGINT UNSIGNED NULL,
  verified_at         DATETIME NULL,
  rejection_note      VARCHAR(255) NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at          DATETIME NULL,
  UNIQUE KEY uq_fee_payments_branch_rcpt (branch_id, receipt_no),
  KEY idx_fp_branch_date_status (branch_id, paid_on, status),
  KEY idx_fp_student_cat (student_id, fee_type_id),
  CONSTRAINT chk_fp_amount CHECK (amount > 0),
  CONSTRAINT fk_fp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_fee_type FOREIGN KEY (fee_type_id) REFERENCES fee_types(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_mode FOREIGN KEY (payment_mode_id) REFERENCES payment_modes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_entered_by FOREIGN KEY (entered_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_verified_by FOREIGN KEY (verified_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fp_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- EXTRA: Supports splitting one receipt across multiple semesters while keeping receipt_no unique per branch
CREATE TABLE fee_payment_allocations (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL, -- EXTRA
  fee_payment_id BIGINT UNSIGNED NOT NULL,
  semester_no    TINYINT UNSIGNED NULL,
  slot_no        TINYINT UNSIGNED NULL,
  amount         DECIMAL(12,2) NOT NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_fpa_branch (branch_id),
  KEY idx_fpa_payment (fee_payment_id),
  CONSTRAINT chk_fpa_amount CHECK (amount > 0),
  CONSTRAINT fk_fpa_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fpa_payment FOREIGN KEY (fee_payment_id) REFERENCES fee_payments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE bank_deposits (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id    BIGINT UNSIGNED NOT NULL,
  deposit_date DATE NOT NULL,
  amount       DECIMAL(12,2) NOT NULL,
  deposit_mode ENUM('Cash', 'Online', 'Transfer') NOT NULL DEFAULT 'Cash',
  reference_no VARCHAR(120) NULL,
  student_id   BIGINT UNSIGNED NULL,
  entered_by   BIGINT UNSIGNED NOT NULL,
  status       ENUM('Draft', 'Submitted') NOT NULL DEFAULT 'Draft',
  submitted_on DATE NULL,
  created_by   BIGINT UNSIGNED NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at   DATETIME NULL,
  KEY idx_bd_branch_date (branch_id, deposit_date),
  CONSTRAINT chk_bd_amount CHECK (amount > 0),
  CONSTRAINT fk_bd_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_bd_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_bd_entered_by FOREIGN KEY (entered_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_bd_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE expenses (
  id                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id          BIGINT UNSIGNED NOT NULL,
  expense_date       DATE NOT NULL,
  category_id        BIGINT UNSIGNED NOT NULL,
  description        VARCHAR(255) NULL,
  amount             DECIMAL(12,2) NOT NULL,
  raised_by          BIGINT UNSIGNED NOT NULL,
  approval_level     ENUM('head', 'owner') NOT NULL DEFAULT 'head',
  status             ENUM('Draft', 'Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Draft',
  submitted_on       DATE NULL,
  approved_by        BIGINT UNSIGNED NULL,
  approved_at        DATETIME NULL,
  rejection_note     VARCHAR(255) NULL,
  bill_attachment_id BIGINT UNSIGNED NULL,
  created_by         BIGINT UNSIGNED NULL,
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at         DATETIME NULL,
  KEY idx_exp_branch_date_status (branch_id, expense_date, status),
  KEY idx_exp_status_level (status, approval_level),
  CONSTRAINT chk_exp_amount CHECK (amount > 0),
  CONSTRAINT fk_exp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exp_cat FOREIGN KEY (category_id) REFERENCES expense_categories(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exp_raised_by FOREIGN KEY (raised_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exp_approved_by FOREIGN KEY (approved_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exp_bill FOREIGN KEY (bill_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exp_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- From denBox() / D.meta.closing in prototype
CREATE TABLE daily_cash_closings (
  id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id       BIGINT UNSIGNED NOT NULL,
  closing_date    DATE NOT NULL,
  expected_close  DECIMAL(12,2) NOT NULL,
  counted_total   DECIMAL(12,2) NOT NULL,
  held_by         ENUM('office', 'staff') NOT NULL,
  holder_staff_id BIGINT UNSIGNED NULL,
  recorded_by     BIGINT UNSIGNED NOT NULL,
  recorded_on     DATE NOT NULL,
  created_by      BIGINT UNSIGNED NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_dcc_branch_date (branch_id, closing_date),
  KEY idx_dcc_branch (branch_id),
  CONSTRAINT chk_dcc_counted CHECK (counted_total >= 0),
  CONSTRAINT fk_dcc_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_dcc_holder FOREIGN KEY (holder_staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_dcc_recorded_by FOREIGN KEY (recorded_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_dcc_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE daily_cash_denominations (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  closing_id   BIGINT UNSIGNED NOT NULL,
  denomination SMALLINT UNSIGNED NOT NULL,
  unit_count   INT UNSIGNED NOT NULL DEFAULT 0,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_dcd_closing_denom (closing_id, denomination),
  CONSTRAINT chk_dcd_denom CHECK (denomination IN (500, 200, 100, 50, 20, 10, 5, 2, 1)),
  CONSTRAINT fk_dcd_closing FOREIGN KEY (closing_id) REFERENCES daily_cash_closings(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE budgets (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id   BIGINT UNSIGNED NOT NULL,
  period_ym   CHAR(7) NOT NULL DEFAULT 'DEFAULT',
  category_id BIGINT UNSIGNED NOT NULL,
  amount      DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  created_by  BIGINT UNSIGNED NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_budgets (branch_id, period_ym, category_id),
  KEY idx_budgets_branch_period (branch_id, period_ym),
  CONSTRAINT chk_budgets_amount CHECK (amount >= 0),
  CONSTRAINT fk_bud_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_bud_cat FOREIGN KEY (category_id) REFERENCES expense_categories(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_bud_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE approval_actions (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id   BIGINT UNSIGNED NULL, -- EXTRA
  entity_type ENUM('fee_payment', 'expense', 'fine', 'leave_request', 'staff_decision', 'purchase_requirement') NOT NULL,
  entity_id   BIGINT UNSIGNED NOT NULL,
  action      ENUM('Approved', 'Verified', 'Rejected', 'Held', 'Waived', 'Upheld') NOT NULL,
  acted_by    BIGINT UNSIGNED NOT NULL,
  remarks     TEXT NULL,
  acted_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_aa_branch (branch_id),
  KEY idx_aa_entity (entity_type, entity_id),
  CONSTRAINT fk_appr_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_appr_actor FOREIGN KEY (acted_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE message_outbox (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NULL, -- EXTRA
  recipient_name VARCHAR(120) NOT NULL,
  phone          VARCHAR(20) NOT NULL,
  kind           VARCHAR(64) NOT NULL,
  template_id    BIGINT UNSIGNED NULL,
  message_text   TEXT NOT NULL,
  channel        ENUM('WhatsApp', 'SMS') NOT NULL DEFAULT 'WhatsApp',
  status         ENUM('Queued', 'Sent', 'Failed') NOT NULL DEFAULT 'Queued',
  related_type   VARCHAR(64) NULL,
  related_id     BIGINT UNSIGNED NULL,
  student_id     BIGINT UNSIGNED NULL, -- EXTRA: allows student role to view own messages
  sent_at        DATETIME NULL,
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_mo_branch_status (branch_id, status),
  KEY idx_mo_student (student_id),
  CONSTRAINT fk_mo_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_mo_tpl FOREIGN KEY (template_id) REFERENCES message_templates(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_mo_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_mo_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 7: ACADEMICS
-- ============================================================================

CREATE TABLE classes (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  class_date          DATE NOT NULL,
  class_time          TIME NOT NULL,
  course_id           BIGINT UNSIGNED NOT NULL,
  year_no             TINYINT UNSIGNED NOT NULL,
  subject_id          BIGINT UNSIGNED NOT NULL,
  teacher_id          BIGINT UNSIGNED NOT NULL,
  topic               VARCHAR(200) NULL,
  class_type          ENUM('Theory', 'Practical') NOT NULL,
  status              ENUM('Planned', 'Done', 'Not done', 'Rescheduled') NOT NULL DEFAULT 'Planned',
  total_students      INT UNSIGNED NOT NULL DEFAULT 0,
  present_count       INT UNSIGNED NOT NULL DEFAULT 0,
  proof_attachment_id BIGINT UNSIGNED NULL,
  note                VARCHAR(255) NULL,
  marked_at           DATETIME NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at          DATETIME NULL,
  KEY idx_classes_branch_date (branch_id, class_date),
  KEY idx_classes_teacher_date (teacher_id, class_date),
  CONSTRAINT chk_classes_att CHECK (present_count <= total_students),
  CONSTRAINT fk_cl_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cl_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cl_subject FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cl_teacher FOREIGN KEY (teacher_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cl_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cl_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- EXTRA: student-level attendance per class session
CREATE TABLE class_attendance (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id  BIGINT UNSIGNED NOT NULL, -- EXTRA
  class_id   BIGINT UNSIGNED NOT NULL,
  student_id BIGINT UNSIGNED NOT NULL,
  status     ENUM('Present', 'Absent', 'Late') NOT NULL DEFAULT 'Present',
  created_by BIGINT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_class_attendance (class_id, student_id),
  KEY idx_ca_branch (branch_id),
  KEY idx_ca_student (student_id),
  CONSTRAINT fk_ca_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ca_class FOREIGN KEY (class_id) REFERENCES classes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ca_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ca_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- From D.meta.stuAtt in vAttendance()
CREATE TABLE student_daily_attendance (
  id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id       BIGINT UNSIGNED NOT NULL,
  student_id      BIGINT UNSIGNED NOT NULL,
  attendance_date DATE NOT NULL,
  status          ENUM('P', 'A', 'T', 'I') NOT NULL, -- P=Present, A=Absent, T=Training, I=Irregular
  marked_by       BIGINT UNSIGNED NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_sda_student_date (student_id, attendance_date),
  KEY idx_sda_branch_date (branch_id, attendance_date),
  CONSTRAINT fk_sda_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sda_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sda_marked_by FOREIGN KEY (marked_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE syllabus_topics (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  subject_id   BIGINT UNSIGNED NOT NULL,
  unit_no      SMALLINT UNSIGNED NOT NULL,
  title        VARCHAR(200) NOT NULL,
  planned_week TINYINT UNSIGNED NOT NULL DEFAULT 1,
  due_date     DATE NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_st_subj_unit (subject_id, unit_no),
  CONSTRAINT fk_st_subject FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE syllabus_completions (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  syllabus_topic_id   BIGINT UNSIGNED NOT NULL,
  teacher_id          BIGINT UNSIGNED NOT NULL,
  academic_year_id    BIGINT UNSIGNED NOT NULL,
  class_id            BIGINT UNSIGNED NULL,
  completed_on        DATE NOT NULL,
  proof_attachment_id BIGINT UNSIGNED NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_sc_topic_teacher (syllabus_topic_id, teacher_id, branch_id, academic_year_id),
  KEY idx_sc_branch_teacher (branch_id, teacher_id),
  CONSTRAINT fk_sc_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sc_topic FOREIGN KEY (syllabus_topic_id) REFERENCES syllabus_topics(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sc_teacher FOREIGN KEY (teacher_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sc_ay FOREIGN KEY (academic_year_id) REFERENCES academic_years(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sc_class FOREIGN KEY (class_id) REFERENCES classes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sc_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sc_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE practical_items (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  subject_id BIGINT UNSIGNED NOT NULL,
  item_order SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  name       VARCHAR(200) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_pi_subj_order (subject_id, item_order),
  CONSTRAINT fk_pi_subject FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE practical_schedules (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  teacher_id          BIGINT UNSIGNED NOT NULL,
  practical_item_id   BIGINT UNSIGNED NOT NULL,
  academic_year_id    BIGINT UNSIGNED NOT NULL,
  week_no             TINYINT UNSIGNED NOT NULL,
  due_date            DATE NOT NULL,
  status              ENUM('Pending', 'Done', 'Overdue') NOT NULL DEFAULT 'Pending',
  completed_on        DATE NULL,
  proof_attachment_id BIGINT UNSIGNED NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_ps_sched (teacher_id, branch_id, practical_item_id, academic_year_id, week_no),
  KEY idx_ps_branch_due (branch_id, due_date, status),
  CONSTRAINT fk_psch_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_psch_teacher FOREIGN KEY (teacher_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_psch_item FOREIGN KEY (practical_item_id) REFERENCES practical_items(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_psch_ay FOREIGN KEY (academic_year_id) REFERENCES academic_years(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_psch_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_psch_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE assignments (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id           BIGINT UNSIGNED NOT NULL,
  teacher_id          BIGINT UNSIGNED NOT NULL,
  subject_id          BIGINT UNSIGNED NOT NULL,
  week_start          DATE NOT NULL,
  title               VARCHAR(200) NOT NULL,
  details             TEXT NULL,
  due_date            DATE NOT NULL,
  remarks             TEXT NULL,
  updated_on          DATE NOT NULL,
  proof_attachment_id BIGINT UNSIGNED NULL,
  created_by          BIGINT UNSIGNED NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at          DATETIME NULL,
  UNIQUE KEY uq_asg_teacher_subj_week (teacher_id, subject_id, week_start),
  KEY idx_asg_branch_week (branch_id, week_start),
  CONSTRAINT chk_asg_due CHECK (due_date >= week_start),
  CONSTRAINT fk_asg_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_asg_teacher FOREIGN KEY (teacher_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_asg_subject FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_asg_proof FOREIGN KEY (proof_attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_asg_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE exams (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL,
  title          VARCHAR(200) NOT NULL,
  kind           ENUM('University', 'Internal', 'Practical') NOT NULL,
  exam_date      DATE NOT NULL,
  status         ENUM('Upcoming', 'Pending docs', 'Submitted', 'Completed') NOT NULL DEFAULT 'Upcoming',
  owner_staff_id BIGINT UNSIGNED NOT NULL,
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at     DATETIME NULL,
  KEY idx_exams_branch_date (branch_id, exam_date),
  CONSTRAINT fk_exams_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exams_owner FOREIGN KEY (owner_staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_exams_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE exam_checklist_items (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL, -- EXTRA
  exam_id       BIGINT UNSIGNED NOT NULL,
  item_name     VARCHAR(200) NOT NULL,
  is_done       TINYINT(1) NOT NULL DEFAULT 0,
  attachment_id BIGINT UNSIGNED NULL,
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_eci_branch (branch_id),
  KEY idx_eci_exam (exam_id),
  CONSTRAINT fk_eci_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eci_exam FOREIGN KEY (exam_id) REFERENCES exams(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eci_attach FOREIGN KEY (attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eci_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE exam_hall_tickets (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL, -- EXTRA
  exam_id       BIGINT UNSIGNED NOT NULL,
  student_id    BIGINT UNSIGNED NOT NULL,
  ticket_no     VARCHAR(40) NOT NULL,
  issued_on     DATE NULL,
  status        ENUM('Pending', 'Issued', 'Withheld') NOT NULL DEFAULT 'Pending',
  attachment_id BIGINT UNSIGNED NULL,
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_eht_exam_student (exam_id, student_id),
  UNIQUE KEY uq_eht_ticket_no (ticket_no),
  KEY idx_eht_branch (branch_id),
  CONSTRAINT fk_eht_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eht_exam FOREIGN KEY (exam_id) REFERENCES exams(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eht_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eht_attach FOREIGN KEY (attachment_id) REFERENCES attachments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_eht_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE assessments (
  id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id       BIGINT UNSIGNED NOT NULL, -- EXTRA
  exam_id         BIGINT UNSIGNED NULL,
  course_id       BIGINT UNSIGNED NOT NULL,
  subject_id      BIGINT UNSIGNED NULL,
  title           VARCHAR(150) NOT NULL,
  max_marks       DECIMAL(6,2) NOT NULL DEFAULT 100.00,
  assessment_date DATE NULL,
  created_by      BIGINT UNSIGNED NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_assess_branch_course (branch_id, course_id),
  CONSTRAINT chk_assess_max CHECK (max_marks > 0),
  CONSTRAINT fk_assess_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_assess_exam FOREIGN KEY (exam_id) REFERENCES exams(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_assess_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_assess_subject FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_assess_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE assessment_scores (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL, -- EXTRA
  assessment_id  BIGINT UNSIGNED NOT NULL,
  student_id     BIGINT UNSIGNED NOT NULL,
  marks_obtained DECIMAL(6,2) NOT NULL,
  remarks        VARCHAR(255) NULL,
  recorded_by    BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_as_assess_student (assessment_id, student_id),
  KEY idx_as_branch (branch_id),
  KEY idx_as_student (student_id),
  CONSTRAINT chk_as_marks CHECK (marks_obtained >= 0),
  CONSTRAINT fk_as_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_as_assess FOREIGN KEY (assessment_id) REFERENCES assessments(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_as_student FOREIGN KEY (student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_as_recorded_by FOREIGN KEY (recorded_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE academic_calendar_events (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id  BIGINT UNSIGNED NULL, -- NULL = institute-wide
  title      VARCHAR(180) NOT NULL,
  event_type ENUM('Term', 'Exam', 'Holiday', 'Seminar', 'Other') NOT NULL DEFAULT 'Other',
  from_date  DATE NOT NULL,
  to_date    DATE NOT NULL,
  notes      TEXT NULL,
  created_by BIGINT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_ace_branch_dates (branch_id, from_date, to_date),
  CONSTRAINT chk_ace_dates CHECK (to_date >= from_date),
  CONSTRAINT fk_ace_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ace_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 8: MARKETING & ADMISSIONS PIPELINE
-- ============================================================================

CREATE TABLE leads (
  id                   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id            BIGINT UNSIGNED NOT NULL,
  name                 VARCHAR(120) NOT NULL,
  phone                VARCHAR(20) NOT NULL,
  course_id            BIGINT UNSIGNED NOT NULL,
  source_id            BIGINT UNSIGNED NOT NULL,
  status_id            BIGINT UNSIGNED NOT NULL,
  assigned_staff_id    BIGINT UNSIGNED NOT NULL,
  created_on           DATE NOT NULL,
  next_follow_up       DATE NULL,
  admitted_on          DATE NULL,
  lost_reason          VARCHAR(255) NULL,
  converted_student_id BIGINT UNSIGNED NULL,
  created_by           BIGINT UNSIGNED NULL,
  created_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at           DATETIME NULL,
  KEY idx_leads_branch_status (branch_id, status_id, next_follow_up),
  KEY idx_leads_staff (assigned_staff_id),
  CONSTRAINT fk_leads_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leads_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leads_source FOREIGN KEY (source_id) REFERENCES lead_sources(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leads_status FOREIGN KEY (status_id) REFERENCES lead_statuses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leads_staff FOREIGN KEY (assigned_staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leads_student FOREIGN KEY (converted_student_id) REFERENCES students(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_leads_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE students
  ADD CONSTRAINT fk_students_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
    ON UPDATE CASCADE ON DELETE RESTRICT;

CREATE TABLE lead_followups (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL, -- EXTRA
  lead_id        BIGINT UNSIGNED NOT NULL,
  staff_id       BIGINT UNSIGNED NOT NULL,
  followup_date  DATE NOT NULL,
  outcome_id     BIGINT UNSIGNED NOT NULL,
  note           TEXT NULL,
  next_follow_up DATE NULL,
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_lf_branch_date (branch_id, followup_date),
  KEY idx_lf_lead (lead_id),
  CONSTRAINT fk_lf_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lf_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lf_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lf_outcome FOREIGN KEY (outcome_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lf_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE field_gps_points (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id   BIGINT UNSIGNED NOT NULL,
  staff_id    BIGINT UNSIGNED NOT NULL,
  recorded_at DATETIME NOT NULL,
  latitude    DECIMAL(10,7) NOT NULL,
  longitude   DECIMAL(10,7) NOT NULL,
  accuracy_m  DECIMAL(7,2) NULL,
  place       VARCHAR(200) NULL,
  purpose     VARCHAR(200) NULL,
  is_live     TINYINT(1) NOT NULL DEFAULT 0,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_fgp_branch_staff_ts (branch_id, staff_id, recorded_at),
  CONSTRAINT fk_fgp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fgp_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE field_visit_logs (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL,
  staff_id      BIGINT UNSIGNED NOT NULL,
  visit_date    DATE NOT NULL,
  area_visited  VARCHAR(150) NOT NULL,
  students_met  INT UNSIGNED NOT NULL DEFAULT 0,
  details_count INT UNSIGNED NOT NULL DEFAULT 0,
  km_covered    DECIMAL(7,2) NOT NULL DEFAULT 0.00,
  created_by    BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at    DATETIME NULL,
  KEY idx_fvl_branch_date (branch_id, visit_date),
  KEY idx_fvl_staff (staff_id),
  CONSTRAINT chk_fvl_counts CHECK (details_count <= students_met AND km_covered >= 0),
  CONSTRAINT fk_fvl_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fvl_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fvl_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE field_visit_students (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id     BIGINT UNSIGNED NOT NULL, -- EXTRA
  visit_log_id  BIGINT UNSIGNED NOT NULL,
  student_name  VARCHAR(120) NOT NULL,
  phone         VARCHAR(20) NOT NULL,
  status_id     BIGINT UNSIGNED NULL,
  lead_id       BIGINT UNSIGNED NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_fvs_branch (branch_id),
  KEY idx_fvs_visit (visit_log_id),
  CONSTRAINT fk_fvs_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fvs_visit FOREIGN KEY (visit_log_id) REFERENCES field_visit_logs(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fvs_status FOREIGN KEY (status_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_fvs_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE school_visits (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id        BIGINT UNSIGNED NOT NULL,
  school_name      VARCHAR(180) NOT NULL,
  visit_date       DATE NOT NULL,
  contact_person   VARCHAR(120) NULL,
  contact_phone    VARCHAR(20) NULL,
  staff_id         BIGINT UNSIGNED NOT NULL,
  students_reached INT UNSIGNED NOT NULL DEFAULT 0,
  outcome_id       BIGINT UNSIGNED NOT NULL,
  notes            TEXT NULL,
  created_by       BIGINT UNSIGNED NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at       DATETIME NULL,
  KEY idx_sv_branch_date (branch_id, visit_date),
  CONSTRAINT fk_sv_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sv_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sv_outcome FOREIGN KEY (outcome_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sv_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE tele_call_logs (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id         BIGINT UNSIGNED NOT NULL,
  log_date          DATE NOT NULL,
  staff_id          BIGINT UNSIGNED NOT NULL,
  calls_made        INT UNSIGNED NOT NULL DEFAULT 0,
  enquiries_count   INT UNSIGNED NOT NULL DEFAULT 0,
  admissions_count  INT UNSIGNED NOT NULL DEFAULT 0,
  notes             TEXT NULL,
  created_by        BIGINT UNSIGNED NULL,
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at        DATETIME NULL,
  KEY idx_tcl_branch_date (branch_id, log_date),
  CONSTRAINT fk_tcl_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcl_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcl_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- From D.tele in vTeachMkt()
CREATE TABLE tele_calling_prospects (
  id                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id          BIGINT UNSIGNED NOT NULL,
  staff_id           BIGINT UNSIGNED NOT NULL,
  school_name        VARCHAR(180) NOT NULL,
  area               VARCHAR(120) NULL,
  student_name       VARCHAR(120) NOT NULL,
  phone              VARCHAR(20) NOT NULL,
  education_id       BIGINT UNSIGNED NULL,
  course_id          BIGINT UNSIGNED NOT NULL,
  remark_id          BIGINT UNSIGNED NULL,
  note               TEXT NULL,
  callback_date      DATE NULL,
  last_called_on     DATE NULL,
  calls_count        INT UNSIGNED NOT NULL DEFAULT 0,
  lead_id            BIGINT UNSIGNED NULL,
  created_by         BIGINT UNSIGNED NULL,
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_tcp_branch_staff (branch_id, staff_id),
  KEY idx_tcp_school (school_name),
  CONSTRAINT fk_tcp_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcp_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcp_edu FOREIGN KEY (education_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcp_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcp_remark FOREIGN KEY (remark_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcp_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_tcp_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE distribution_logs (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL,
  dist_date      DATE NOT NULL,
  item_id        BIGINT UNSIGNED NOT NULL,
  quantity       INT UNSIGNED NOT NULL DEFAULT 0,
  staff_id       BIGINT UNSIGNED NOT NULL,
  area_or_school VARCHAR(180) NOT NULL,
  forms_returned INT UNSIGNED NOT NULL DEFAULT 0,
  notes          TEXT NULL,
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at     DATETIME NULL,
  KEY idx_dl_branch_date (branch_id, dist_date),
  CONSTRAINT fk_dl_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_dl_item FOREIGN KEY (item_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_dl_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_dl_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE referrals (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id        BIGINT UNSIGNED NOT NULL,
  referral_date    DATE NOT NULL,
  referred_by_name VARCHAR(120) NOT NULL,
  referred_by_phone VARCHAR(20) NULL,
  referred_name    VARCHAR(120) NOT NULL,
  referred_phone   VARCHAR(20) NULL,
  course_id        BIGINT UNSIGNED NOT NULL,
  staff_id         BIGINT UNSIGNED NOT NULL,
  status_id        BIGINT UNSIGNED NOT NULL,
  created_by       BIGINT UNSIGNED NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at       DATETIME NULL,
  KEY idx_ref_branch_date (branch_id, referral_date),
  CONSTRAINT fk_ref_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ref_course FOREIGN KEY (course_id) REFERENCES courses(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ref_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ref_status FOREIGN KEY (status_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ref_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE marketing_targets (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id         BIGINT UNSIGNED NOT NULL,
  staff_id          BIGINT UNSIGNED NOT NULL,
  target_month      CHAR(7) NOT NULL,
  target_admissions INT UNSIGNED NOT NULL DEFAULT 0,
  created_by        BIGINT UNSIGNED NULL,
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_mt_staff_month (staff_id, target_month),
  KEY idx_mt_branch_month (branch_id, target_month),
  CONSTRAINT fk_mt_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_mt_staff FOREIGN KEY (staff_id) REFERENCES staff(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_mt_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MODULE 9: BUILDING & OPERATIONS
-- ============================================================================

CREATE TABLE inventory_items (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id    BIGINT UNSIGNED NOT NULL,
  item_name    VARCHAR(150) NOT NULL,
  category_id  BIGINT UNSIGNED NOT NULL,
  quantity     INT UNSIGNED NOT NULL DEFAULT 0,
  location     VARCHAR(150) NULL,
  condition_id BIGINT UNSIGNED NOT NULL,
  added_date   DATE NOT NULL,
  created_by   BIGINT UNSIGNED NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at   DATETIME NULL,
  KEY idx_inv_branch_cond (branch_id, condition_id),
  CONSTRAINT fk_inv_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_inv_cat FOREIGN KEY (category_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_inv_cond FOREIGN KEY (condition_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_inv_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE building_approvals (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id    BIGINT UNSIGNED NOT NULL,
  title        VARCHAR(180) NOT NULL,
  authority_id BIGINT UNSIGNED NOT NULL,
  applied_on   DATE NULL,
  valid_till   DATE NULL,
  status       ENUM('Applied', 'Approved', 'Rejected', 'Renewal due') NOT NULL DEFAULT 'Applied',
  notes        TEXT NULL,
  created_by   BIGINT UNSIGNED NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at   DATETIME NULL,
  KEY idx_ba_branch_status (branch_id, status, valid_till),
  CONSTRAINT chk_ba_dates CHECK (valid_till IS NULL OR applied_on IS NULL OR valid_till >= applied_on),
  CONSTRAINT fk_ba_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ba_auth FOREIGN KEY (authority_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ba_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE maintenance_requests (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id      BIGINT UNSIGNED NOT NULL,
  area           VARCHAR(150) NOT NULL,
  issue_details  TEXT NOT NULL,
  reported_on    DATE NOT NULL,
  assigned_to    VARCHAR(150) NULL,
  estimated_cost DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  status         ENUM('Open', 'In progress', 'Done') NOT NULL DEFAULT 'Open',
  created_by     BIGINT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at     DATETIME NULL,
  KEY idx_mr_branch_status (branch_id, status),
  CONSTRAINT chk_mr_cost CHECK (estimated_cost >= 0),
  CONSTRAINT fk_mr_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_mr_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE purchase_requirements (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  branch_id   BIGINT UNSIGNED NOT NULL,
  item_name   VARCHAR(180) NOT NULL,
  quantity    INT UNSIGNED NOT NULL DEFAULT 1,
  reason      TEXT NULL,
  needed_by   DATE NULL,
  priority_id BIGINT UNSIGNED NOT NULL,
  status      ENUM('Requested', 'Approved', 'Purchased', 'Rejected') NOT NULL DEFAULT 'Requested',
  created_by  BIGINT UNSIGNED NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at  DATETIME NULL,
  KEY idx_prq_branch_status (branch_id, status),
  CONSTRAINT chk_prq_qty CHECK (quantity > 0),
  CONSTRAINT fk_prq_branch FOREIGN KEY (branch_id) REFERENCES branches(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_prq_prio FOREIGN KEY (priority_id) REFERENCES lookup_values(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_prq_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- REPORTING VIEWS
-- ============================================================================

CREATE OR REPLACE VIEW v_student_fee_balance AS
SELECT
  s.id AS student_id,
  s.student_code,
  s.name AS student_name,
  s.branch_id,
  s.course_id,
  s.current_year,
  COALESCE(SUM(sfp.amount_due - sfp.concession), 0.00) AS total_due,
  COALESCE((
    SELECT SUM(fp.amount)
    FROM fee_payments fp
    WHERE fp.student_id = s.id AND fp.status = 'Verified' AND fp.deleted_at IS NULL
  ), 0.00) AS total_paid,
  COALESCE(SUM(sfp.amount_due - sfp.concession), 0.00) - COALESCE((
    SELECT SUM(fp.amount)
    FROM fee_payments fp
    WHERE fp.student_id = s.id AND fp.status = 'Verified' AND fp.deleted_at IS NULL
  ), 0.00) AS balance_due
FROM students s
LEFT JOIN student_fee_plans sfp ON sfp.student_id = s.id
WHERE s.deleted_at IS NULL
GROUP BY s.id, s.student_code, s.name, s.branch_id, s.course_id, s.current_year;

CREATE OR REPLACE VIEW v_branch_collection_daily AS
SELECT
  fp.branch_id,
  b.code AS branch_code,
  b.name AS branch_name,
  fp.paid_on AS collection_date,
  SUM(CASE WHEN pm.is_online = 0 AND fp.status = 'Verified' THEN fp.amount ELSE 0.00 END) AS cash_verified,
  SUM(CASE WHEN pm.is_online = 1 AND fp.status = 'Verified' THEN fp.amount ELSE 0.00 END) AS online_verified,
  SUM(CASE WHEN fp.status = 'Verified' THEN fp.amount ELSE 0.00 END) AS total_verified,
  SUM(CASE WHEN fp.status = 'Pending' THEN fp.amount ELSE 0.00 END) AS total_pending_verification,
  COUNT(CASE WHEN fp.status = 'Verified' THEN 1 END) AS verified_receipt_count
FROM fee_payments fp
JOIN branches b ON b.id = fp.branch_id
JOIN payment_modes pm ON pm.id = fp.payment_mode_id
WHERE fp.deleted_at IS NULL
GROUP BY fp.branch_id, b.code, b.name, fp.paid_on;

CREATE OR REPLACE VIEW v_expense_pending_approvals AS
SELECT
  e.id AS expense_id,
  e.branch_id,
  b.name AS branch_name,
  e.expense_date,
  ec.name AS category_name,
  e.description,
  e.amount,
  e.approval_level,
  e.raised_by,
  u.username AS raised_by_username,
  e.created_at
FROM expenses e
JOIN branches b ON b.id = e.branch_id
JOIN expense_categories ec ON ec.id = e.category_id
JOIN users u ON u.id = e.raised_by
WHERE e.status = 'Pending' AND e.deleted_at IS NULL;

CREATE OR REPLACE VIEW v_staff_attendance_month AS
SELECT
  sa.branch_id,
  sa.staff_id,
  st.name AS staff_name,
  DATE_FORMAT(sa.attendance_date, '%Y-%m') AS attendance_month,
  COUNT(*) AS marked_days,
  SUM(CASE WHEN sa.status IN ('Present', 'Field visit') THEN 1.0 WHEN sa.status = 'Half day' THEN 0.5 ELSE 0.0 END) AS effective_days,
  SUM(CASE WHEN sa.status = 'Absent' THEN 1 ELSE 0 END) AS absent_days
FROM staff_attendance sa
JOIN staff st ON st.id = sa.staff_id
WHERE st.deleted_at IS NULL
GROUP BY sa.branch_id, sa.staff_id, st.name, DATE_FORMAT(sa.attendance_date, '%Y-%m');

CREATE OR REPLACE VIEW v_lead_funnel AS
SELECT
  l.branch_id,
  b.name AS branch_name,
  ls.code AS status_code,
  ls.name AS status_name,
  COUNT(*) AS lead_count
FROM leads l
JOIN branches b ON b.id = l.branch_id
JOIN lead_statuses ls ON ls.id = l.status_id
WHERE l.deleted_at IS NULL
GROUP BY l.branch_id, b.name, ls.code, ls.name, ls.sort_order
ORDER BY l.branch_id, ls.sort_order;

CREATE OR REPLACE VIEW v_fines_pending AS
SELECT
  f.id AS fine_id,
  f.branch_id,
  b.name AS branch_name,
  f.staff_id,
  st.name AS staff_name,
  sr.code AS rule_code,
  sr.name AS rule_name,
  f.reason,
  f.amount,
  f.fine_date,
  f.status,
  f.dispute_status,
  f.dispute_reason,
  f.disputed_at
FROM fines f
JOIN branches b ON b.id = f.branch_id
JOIN staff st ON st.id = f.staff_id
JOIN sop_rules sr ON sr.id = f.sop_rule_id
WHERE f.status IN ('Proposed', 'Disputed') OR f.dispute_status = 'Open';
