-- ARROW Institute ERP — Role Database: arrow_accountant
-- Role: Accountant (One Branch / Own Records)
-- Derived automatically from `arrow_erp` by generate_role_dbs.py. Do not edit by hand.
-- Tables: 42 total (25 CORE, 17 SUPPORT)

DROP DATABASE IF EXISTS `arrow_accountant`;
CREATE DATABASE `arrow_accountant` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `arrow_accountant`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `branches` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(10) NOT NULL,
  `name` varchar(100) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `pincode` varchar(10) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(120) DEFAULT NULL,
  `latitude` decimal(10,7) DEFAULT NULL,
  `longitude` decimal(10,7) DEFAULT NULL,
  `geofence_radius_m` int NOT NULL DEFAULT '200',
  `id_card_address` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `departments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(80) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `expense_categories` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(60) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `fee_types` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(60) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `kpi_components` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_group` enum('Teacher','Marketing','Accountant','Admin','Head') NOT NULL,
  `component` varchar(100) NOT NULL,
  `weight` decimal(5,2) NOT NULL,
  `sort_order` smallint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_kc` (`staff_group`,`component`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `lead_sources` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(60) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `leave_types` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(60) NOT NULL,
  `is_paid` tinyint(1) NOT NULL DEFAULT '1',
  `yearly_quota` decimal(4,1) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `lookup_types` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(40) NOT NULL,
  `name` varchar(80) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `message_templates` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(40) NOT NULL,
  `name` varchar(80) NOT NULL,
  `channel` enum('WhatsApp','SMS','Email') NOT NULL DEFAULT 'WhatsApp',
  `body` text NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `payment_modes` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(40) NOT NULL,
  `is_cash` tinyint(1) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `roles` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(30) NOT NULL,
  `name` varchar(60) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `scope` enum('All branches','One branch','Own records') NOT NULL DEFAULT 'One branch',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `universities` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(150) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-CORE
CREATE TABLE `branch_rent_payments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `period_ym` char(7) NOT NULL,
  `landlord` varchar(120) DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `paid_on` date DEFAULT NULL,
  `status` enum('Due','Paid') NOT NULL DEFAULT 'Due',
  `reference` varchar(80) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_rent` (`branch_id`,`period_ym`),
  CONSTRAINT `branch_rent_payments_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `budgets` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `category_id` bigint unsigned NOT NULL,
  `period_ym` char(7) NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_bud` (`branch_id`,`category_id`,`period_ym`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `budgets_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `budgets_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `expense_categories` (`id`),
  CONSTRAINT `budgets_chk_1` CHECK ((`amount` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `courses` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(150) NOT NULL,
  `department_id` bigint unsigned NOT NULL,
  `duration_years` tinyint unsigned NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `department_id` (`department_id`),
  CONSTRAINT `courses_ibfk_1` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `designations` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `department_id` bigint unsigned DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  KEY `department_id` (`department_id`),
  CONSTRAINT `designations_ibfk_1` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-CORE
CREATE TABLE `document_sequences` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned DEFAULT NULL,
  `doc_type` varchar(30) NOT NULL,
  `prefix` varchar(15) NOT NULL DEFAULT '',
  `next_number` bigint unsigned NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_seq` (`branch_id`,`doc_type`),
  CONSTRAINT `document_sequences_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `lookup_values` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `lookup_type_id` bigint unsigned NOT NULL,
  `value` varchar(100) NOT NULL,
  `sort_order` smallint NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_lookup` (`lookup_type_id`,`value`),
  CONSTRAINT `lookup_values_ibfk_1` FOREIGN KEY (`lookup_type_id`) REFERENCES `lookup_types` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-CORE
CREATE TABLE `message_outbox` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned DEFAULT NULL,
  `to_name` varchar(120) DEFAULT NULL,
  `phone` varchar(20) NOT NULL,
  `kind` varchar(40) NOT NULL,
  `template_id` bigint unsigned DEFAULT NULL,
  `message_text` text NOT NULL,
  `channel` enum('WhatsApp','SMS','Email') NOT NULL DEFAULT 'WhatsApp',
  `status` enum('Queued','Sent','Failed') NOT NULL DEFAULT 'Queued',
  `related_type` varchar(40) DEFAULT NULL,
  `related_id` bigint unsigned DEFAULT NULL,
  `sent_at` datetime DEFAULT NULL,
  `error_text` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_out` (`status`,`created_at`),
  KEY `branch_id` (`branch_id`),
  KEY `template_id` (`template_id`),
  CONSTRAINT `message_outbox_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `message_outbox_ibfk_2` FOREIGN KEY (`template_id`) REFERENCES `message_templates` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `attachments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `owner_type` varchar(40) NOT NULL,
  `owner_id` bigint unsigned DEFAULT NULL,
  `file_name` varchar(255) NOT NULL,
  `mime_type` varchar(100) DEFAULT NULL,
  `size_bytes` bigint unsigned DEFAULT NULL,
  `storage_path` varchar(500) NOT NULL,
  `uploaded_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_att_owner` (`owner_type`,`owner_id`),
  KEY `uploaded_by` (`uploaded_by`),
  CONSTRAINT `attachments_ibfk_1` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `audit_logs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned DEFAULT NULL,
  `role_id` bigint unsigned DEFAULT NULL,
  `branch_id` bigint unsigned DEFAULT NULL,
  `action` varchar(120) NOT NULL,
  `entity_type` varchar(60) DEFAULT NULL,
  `entity_id` bigint unsigned DEFAULT NULL,
  `old_value` json DEFAULT NULL,
  `new_value` json DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_audit_when` (`created_at`),
  KEY `ix_audit_entity` (`entity_type`,`entity_id`),
  KEY `user_id` (`user_id`),
  KEY `role_id` (`role_id`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `audit_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `audit_logs_ibfk_2` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `audit_logs_ibfk_3` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `bank_deposits` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `deposit_date` date NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `mode` enum('Cash','Online') NOT NULL,
  `reference` varchar(80) DEFAULT NULL,
  `deposited_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_dep` (`branch_id`,`deposit_date`),
  KEY `deposited_by` (`deposited_by`),
  CONSTRAINT `bank_deposits_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `bank_deposits_ibfk_2` FOREIGN KEY (`deposited_by`) REFERENCES `users` (`id`),
  CONSTRAINT `bank_deposits_chk_1` CHECK ((`amount` > 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `expenses` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `expense_date` date NOT NULL,
  `category_id` bigint unsigned NOT NULL,
  `description` varchar(255) NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `raised_by` bigint unsigned NOT NULL,
  `approval_level` enum('head','owner') NOT NULL DEFAULT 'head',
  `status` enum('Pending','Approved','Rejected') NOT NULL DEFAULT 'Pending',
  `approved_by` bigint unsigned DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL,
  `rejection_note` varchar(255) DEFAULT NULL,
  `bill_attachment_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_exp` (`branch_id`,`status`,`expense_date`),
  KEY `category_id` (`category_id`),
  KEY `raised_by` (`raised_by`),
  KEY `approved_by` (`approved_by`),
  KEY `bill_attachment_id` (`bill_attachment_id`),
  CONSTRAINT `expenses_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `expenses_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `expense_categories` (`id`),
  CONSTRAINT `expenses_ibfk_3` FOREIGN KEY (`raised_by`) REFERENCES `users` (`id`),
  CONSTRAINT `expenses_ibfk_4` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`),
  CONSTRAINT `expenses_ibfk_5` FOREIGN KEY (`bill_attachment_id`) REFERENCES `attachments` (`id`),
  CONSTRAINT `expenses_chk_1` CHECK ((`amount` > 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `kpi_score_details` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `kpi_score_id` bigint unsigned NOT NULL,
  `component_id` bigint unsigned NOT NULL,
  `raw_percent` decimal(5,2) NOT NULL,
  `weighted_score` decimal(5,2) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ksd` (`kpi_score_id`,`component_id`),
  KEY `component_id` (`component_id`),
  CONSTRAINT `kpi_score_details_ibfk_1` FOREIGN KEY (`kpi_score_id`) REFERENCES `kpi_scores` (`id`),
  CONSTRAINT `kpi_score_details_ibfk_2` FOREIGN KEY (`component_id`) REFERENCES `kpi_components` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `kpi_scores` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `period_ym` char(7) NOT NULL,
  `total_score` decimal(5,2) NOT NULL,
  `fine_penalty` decimal(5,2) NOT NULL DEFAULT '0.00',
  `calculated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ks` (`staff_id`,`period_ym`),
  CONSTRAINT `kpi_scores_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `leave_balances` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `leave_type_id` bigint unsigned NOT NULL,
  `year_no` smallint NOT NULL,
  `allotted` decimal(4,1) NOT NULL DEFAULT '0.0',
  `used` decimal(4,1) NOT NULL DEFAULT '0.0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_lb` (`staff_id`,`leave_type_id`,`year_no`),
  KEY `leave_type_id` (`leave_type_id`),
  CONSTRAINT `leave_balances_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `leave_balances_ibfk_2` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_types` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `payroll_runs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `period_ym` char(7) NOT NULL,
  `status` enum('Draft','Approved','Paid') NOT NULL DEFAULT 'Draft',
  `run_by` bigint unsigned DEFAULT NULL,
  `approved_by` bigint unsigned DEFAULT NULL,
  `paid_on` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_pr` (`branch_id`,`period_ym`),
  KEY `run_by` (`run_by`),
  KEY `approved_by` (`approved_by`),
  CONSTRAINT `payroll_runs_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `payroll_runs_ibfk_2` FOREIGN KEY (`run_by`) REFERENCES `users` (`id`),
  CONSTRAINT `payroll_runs_ibfk_3` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `payslips` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `payroll_run_id` bigint unsigned NOT NULL,
  `staff_id` bigint unsigned NOT NULL,
  `base_salary` decimal(12,2) NOT NULL,
  `working_days` decimal(4,1) NOT NULL,
  `lop_days` decimal(4,1) NOT NULL DEFAULT '0.0',
  `lop_deduction` decimal(12,2) NOT NULL DEFAULT '0.00',
  `pf_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `fines_total` decimal(12,2) NOT NULL DEFAULT '0.00',
  `incentive` decimal(12,2) NOT NULL DEFAULT '0.00',
  `other_deductions` decimal(12,2) NOT NULL DEFAULT '0.00',
  `net_pay` decimal(12,2) NOT NULL,
  `status` enum('Draft','Final','Paid') NOT NULL DEFAULT 'Draft',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_slip` (`payroll_run_id`,`staff_id`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `payslips_ibfk_1` FOREIGN KEY (`payroll_run_id`) REFERENCES `payroll_runs` (`id`),
  CONSTRAINT `payslips_ibfk_2` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `staff` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `employee_code` varchar(20) NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `name` varchar(120) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(120) DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `gender` enum('Male','Female','Other') DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `department_id` bigint unsigned NOT NULL,
  `designation_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `is_marketing` tinyint(1) NOT NULL DEFAULT '0',
  `joined_on` date NOT NULL,
  `base_salary` decimal(12,2) NOT NULL DEFAULT '0.00',
  `pf_applicable` tinyint(1) NOT NULL DEFAULT '1',
  `monthly_admission_target` smallint unsigned DEFAULT NULL,
  `status` enum('Active','On leave','Resigned') NOT NULL DEFAULT 'Active',
  `deleted_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `employee_code` (`employee_code`),
  UNIQUE KEY `user_id` (`user_id`),
  KEY `ix_staff_branch` (`branch_id`,`status`),
  KEY `department_id` (`department_id`),
  KEY `designation_id` (`designation_id`),
  CONSTRAINT `staff_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `staff_ibfk_2` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  CONSTRAINT `staff_ibfk_3` FOREIGN KEY (`designation_id`) REFERENCES `designations` (`id`),
  CONSTRAINT `staff_ibfk_4` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `staff_chk_1` CHECK ((`base_salary` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-SUPPORT (parent, read-only)
CREATE TABLE `leads` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `name` varchar(120) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `course_id` bigint unsigned DEFAULT NULL,
  `source_id` bigint unsigned DEFAULT NULL,
  `status` enum('New','Contacted','Interested','Visited','Admitted','Lost') NOT NULL DEFAULT 'New',
  `assigned_staff_id` bigint unsigned DEFAULT NULL,
  `created_on` date NOT NULL,
  `next_follow_up` date DEFAULT NULL,
  `admitted_on` date DEFAULT NULL,
  `lost_reason` varchar(255) DEFAULT NULL,
  `converted_student_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_lead` (`branch_id`,`status`),
  KEY `ix_lead_staff` (`assigned_staff_id`,`next_follow_up`),
  KEY `ix_lead_phone` (`phone`),
  KEY `course_id` (`course_id`),
  KEY `source_id` (`source_id`),
  KEY `converted_student_id` (`converted_student_id`),
  CONSTRAINT `leads_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `leads_ibfk_2` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `leads_ibfk_3` FOREIGN KEY (`source_id`) REFERENCES `lead_sources` (`id`),
  CONSTRAINT `leads_ibfk_4` FOREIGN KEY (`assigned_staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `leads_ibfk_5` FOREIGN KEY (`converted_student_id`) REFERENCES `students` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

-- ROLE-CORE
CREATE TABLE `students` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `student_code` varchar(20) NOT NULL,
  `admission_no` varchar(30) DEFAULT NULL,
  `name` varchar(120) NOT NULL,
  `dob` date DEFAULT NULL,
  `gender` enum('Male','Female','Other') DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(120) DEFAULT NULL,
  `parent_name` varchar(120) DEFAULT NULL,
  `parent_phone` varchar(20) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `photo_attachment_id` bigint unsigned DEFAULT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `course_id` bigint unsigned NOT NULL,
  `university_id` bigint unsigned DEFAULT NULL,
  `current_year` tinyint unsigned NOT NULL DEFAULT '1',
  `from_semester` tinyint unsigned NOT NULL DEFAULT '1',
  `admission_date` date NOT NULL,
  `status` enum('Active','Dropped','Completed','Transferred') NOT NULL DEFAULT 'Active',
  `lead_id` bigint unsigned DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `student_code` (`student_code`),
  UNIQUE KEY `admission_no` (`admission_no`),
  KEY `ix_stu_branch` (`branch_id`,`course_id`,`status`),
  KEY `ix_stu_phone` (`phone`),
  KEY `photo_attachment_id` (`photo_attachment_id`),
  KEY `course_id` (`course_id`),
  KEY `university_id` (`university_id`),
  KEY `fk_students_lead` (`lead_id`),
  CONSTRAINT `fk_students_lead` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`),
  CONSTRAINT `students_ibfk_1` FOREIGN KEY (`photo_attachment_id`) REFERENCES `attachments` (`id`),
  CONSTRAINT `students_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `students_ibfk_3` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `students_ibfk_4` FOREIGN KEY (`university_id`) REFERENCES `universities` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `student_fee_plans` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint unsigned NOT NULL,
  `fee_type_id` bigint unsigned NOT NULL,
  `semester_no` tinyint unsigned DEFAULT NULL,
  `amount_due` decimal(12,2) NOT NULL,
  `concession` decimal(12,2) NOT NULL DEFAULT '0.00',
  `concession_reason` varchar(255) DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_sfp` (`student_id`),
  KEY `fee_type_id` (`fee_type_id`),
  CONSTRAINT `student_fee_plans_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `student_fee_plans_ibfk_2` FOREIGN KEY (`fee_type_id`) REFERENCES `fee_types` (`id`),
  CONSTRAINT `student_fee_plans_chk_1` CHECK ((`amount_due` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `username` varchar(60) NOT NULL,
  `email` varchar(120) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned DEFAULT NULL,
  `staff_id` bigint unsigned DEFAULT NULL,
  `student_id` bigint unsigned DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `last_login_at` datetime DEFAULT NULL,
  `failed_attempts` int NOT NULL DEFAULT '0',
  `locked_until` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `staff_id` (`staff_id`),
  UNIQUE KEY `student_id` (`student_id`),
  KEY `role_id` (`role_id`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `fk_users_staff` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `fk_users_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `users_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `chk_users_exclusive_link` CHECK (((`staff_id` is null) or (`student_id` is null)))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `admission_applications` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `course_id` bigint unsigned NOT NULL,
  `university_id` bigint unsigned DEFAULT NULL,
  `applicant_name` varchar(120) NOT NULL,
  `dob` date DEFAULT NULL,
  `gender` enum('Male','Female','Other') DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(120) DEFAULT NULL,
  `parent_name` varchar(120) DEFAULT NULL,
  `parent_phone` varchar(20) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `previous_qualification` varchar(120) DEFAULT NULL,
  `previous_marks_percent` decimal(5,2) DEFAULT NULL,
  `photo_attachment_id` bigint unsigned DEFAULT NULL,
  `application_fee` decimal(12,2) NOT NULL DEFAULT '0.00',
  `application_fee_payment_id` bigint unsigned DEFAULT NULL,
  `lead_id` bigint unsigned DEFAULT NULL,
  `status` enum('Draft','Submitted','Verified','Admitted','Rejected') NOT NULL DEFAULT 'Draft',
  `student_id` bigint unsigned DEFAULT NULL,
  `submitted_by` bigint unsigned DEFAULT NULL,
  `verified_by` bigint unsigned DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_app` (`branch_id`,`status`),
  KEY `course_id` (`course_id`),
  KEY `university_id` (`university_id`),
  KEY `photo_attachment_id` (`photo_attachment_id`),
  KEY `student_id` (`student_id`),
  KEY `submitted_by` (`submitted_by`),
  KEY `verified_by` (`verified_by`),
  KEY `fk_app_lead` (`lead_id`),
  CONSTRAINT `admission_applications_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `admission_applications_ibfk_2` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `admission_applications_ibfk_3` FOREIGN KEY (`university_id`) REFERENCES `universities` (`id`),
  CONSTRAINT `admission_applications_ibfk_4` FOREIGN KEY (`photo_attachment_id`) REFERENCES `attachments` (`id`),
  CONSTRAINT `admission_applications_ibfk_5` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `admission_applications_ibfk_6` FOREIGN KEY (`submitted_by`) REFERENCES `users` (`id`),
  CONSTRAINT `admission_applications_ibfk_7` FOREIGN KEY (`verified_by`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_app_lead` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `fee_payments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `receipt_no` varchar(30) NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `student_id` bigint unsigned NOT NULL,
  `fee_type_id` bigint unsigned NOT NULL,
  `semester_no` tinyint unsigned DEFAULT NULL,
  `instalment_no` tinyint unsigned DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `payment_mode_id` bigint unsigned NOT NULL,
  `paid_on` date NOT NULL,
  `reference_no` varchar(60) DEFAULT NULL,
  `proof_attachment_id` bigint unsigned DEFAULT NULL,
  `entered_by` bigint unsigned NOT NULL,
  `status` enum('Pending','Verified','Rejected') NOT NULL DEFAULT 'Pending',
  `verified_by` bigint unsigned DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `rejection_note` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_rcpt` (`branch_id`,`receipt_no`),
  KEY `ix_pay_day` (`branch_id`,`paid_on`),
  KEY `ix_pay_stu` (`student_id`),
  KEY `fee_type_id` (`fee_type_id`),
  KEY `payment_mode_id` (`payment_mode_id`),
  KEY `proof_attachment_id` (`proof_attachment_id`),
  KEY `entered_by` (`entered_by`),
  KEY `verified_by` (`verified_by`),
  CONSTRAINT `fee_payments_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `fee_payments_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `fee_payments_ibfk_3` FOREIGN KEY (`fee_type_id`) REFERENCES `fee_types` (`id`),
  CONSTRAINT `fee_payments_ibfk_4` FOREIGN KEY (`payment_mode_id`) REFERENCES `payment_modes` (`id`),
  CONSTRAINT `fee_payments_ibfk_5` FOREIGN KEY (`proof_attachment_id`) REFERENCES `attachments` (`id`),
  CONSTRAINT `fee_payments_ibfk_6` FOREIGN KEY (`entered_by`) REFERENCES `users` (`id`),
  CONSTRAINT `fee_payments_ibfk_7` FOREIGN KEY (`verified_by`) REFERENCES `users` (`id`),
  CONSTRAINT `fee_payments_chk_1` CHECK ((`amount` > 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `leave_requests` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `leave_type_id` bigint unsigned NOT NULL,
  `from_date` date NOT NULL,
  `to_date` date NOT NULL,
  `days` decimal(4,1) NOT NULL,
  `reason` text,
  `status` enum('Pending','Approved','Rejected','Cancelled') NOT NULL DEFAULT 'Pending',
  `decided_by` bigint unsigned DEFAULT NULL,
  `decided_at` datetime DEFAULT NULL,
  `decision_note` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_leave` (`branch_id`,`status`),
  KEY `staff_id` (`staff_id`),
  KEY `leave_type_id` (`leave_type_id`),
  KEY `decided_by` (`decided_by`),
  CONSTRAINT `leave_requests_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `leave_requests_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `leave_requests_ibfk_3` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_types` (`id`),
  CONSTRAINT `leave_requests_ibfk_4` FOREIGN KEY (`decided_by`) REFERENCES `users` (`id`),
  CONSTRAINT `leave_requests_chk_1` CHECK ((`to_date` >= `from_date`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `staff_attendance` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `attendance_date` date NOT NULL,
  `check_in` time DEFAULT NULL,
  `check_out` time DEFAULT NULL,
  `source` enum('Manual','Biometric','Mobile') NOT NULL DEFAULT 'Manual',
  `status` enum('Present','Absent','Half day','Leave') NOT NULL DEFAULT 'Present',
  `marked_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_att` (`staff_id`,`attendance_date`),
  KEY `ix_att_branch` (`branch_id`,`attendance_date`),
  KEY `marked_by` (`marked_by`),
  CONSTRAINT `staff_attendance_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `staff_attendance_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `staff_attendance_ibfk_3` FOREIGN KEY (`marked_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `staff_requests` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `kind` enum('Need','Complaint') NOT NULL,
  `title` varchar(200) NOT NULL,
  `details` text,
  `send_to` enum('HO','Both') NOT NULL DEFAULT 'HO',
  `status` enum('Open','Seen','Closed') NOT NULL DEFAULT 'Open',
  `reply` text,
  `replied_by` bigint unsigned DEFAULT NULL,
  `replied_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_req` (`branch_id`,`status`),
  KEY `staff_id` (`staff_id`),
  KEY `replied_by` (`replied_by`),
  CONSTRAINT `staff_requests_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `staff_requests_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `staff_requests_ibfk_3` FOREIGN KEY (`replied_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `student_documents` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint unsigned NOT NULL,
  `doc_type` varchar(60) NOT NULL,
  `attachment_id` bigint unsigned DEFAULT NULL,
  `is_verified` tinyint(1) NOT NULL DEFAULT '0',
  `verified_by` bigint unsigned DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `remarks` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `student_id` (`student_id`),
  KEY `attachment_id` (`attachment_id`),
  KEY `verified_by` (`verified_by`),
  CONSTRAINT `student_documents_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `student_documents_ibfk_2` FOREIGN KEY (`attachment_id`) REFERENCES `attachments` (`id`),
  CONSTRAINT `student_documents_ibfk_3` FOREIGN KEY (`verified_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `student_id_cards` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint unsigned NOT NULL,
  `card_no` varchar(30) NOT NULL,
  `issued_on` date DEFAULT NULL,
  `valid_till` date DEFAULT NULL,
  `printed_on` date DEFAULT NULL,
  `status` enum('Pending','Printed','Issued','Lost','Reissued') NOT NULL DEFAULT 'Pending',
  `created_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `card_no` (`card_no`),
  KEY `student_id` (`student_id`),
  KEY `created_by` (`created_by`),
  CONSTRAINT `student_id_cards_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `student_id_cards_ibfk_2` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `tasks` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `category_id` bigint unsigned DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `due_date` date NOT NULL,
  `priority` enum('Low','Medium','High') NOT NULL DEFAULT 'Medium',
  `assigned_by` bigint unsigned DEFAULT NULL,
  `is_done` tinyint(1) NOT NULL DEFAULT '0',
  `done_on` date DEFAULT NULL,
  `proof_attachment_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_task` (`staff_id`,`due_date`),
  KEY `branch_id` (`branch_id`),
  KEY `category_id` (`category_id`),
  KEY `assigned_by` (`assigned_by`),
  KEY `proof_attachment_id` (`proof_attachment_id`),
  CONSTRAINT `tasks_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `tasks_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `tasks_ibfk_3` FOREIGN KEY (`category_id`) REFERENCES `lookup_values` (`id`),
  CONSTRAINT `tasks_ibfk_4` FOREIGN KEY (`assigned_by`) REFERENCES `users` (`id`),
  CONSTRAINT `tasks_ibfk_5` FOREIGN KEY (`proof_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `user_sessions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `refresh_token_hash` varchar(255) NOT NULL,
  `device` varchar(120) DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `expires_at` datetime NOT NULL,
  `revoked_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_sess_user` (`user_id`),
  CONSTRAINT `user_sessions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

SET FOREIGN_KEY_CHECKS = 1;

-- Session context helper functions (@erp_branch_id / @erp_staff_id / @erp_student_id)
CREATE FUNCTION fn_erp_branch_id() RETURNS BIGINT UNSIGNED NO SQL SQL SECURITY INVOKER RETURN @erp_branch_id;
CREATE FUNCTION fn_erp_staff_id() RETURNS BIGINT UNSIGNED NO SQL SQL SECURITY INVOKER RETURN @erp_staff_id;

-- Relevant master views
CREATE OR REPLACE VIEW v_student_fee_balance AS
SELECT s.id AS student_id, s.student_code, s.name AS student_name, s.branch_id, s.course_id,
       COALESCE(d.due,0) AS total_due, COALESCE(p.paid,0) AS total_paid, COALESCE(d.due,0)-COALESCE(p.paid,0) AS balance
FROM students s
LEFT JOIN (SELECT student_id, SUM(amount_due-concession) due FROM student_fee_plans GROUP BY student_id) d ON d.student_id=s.id
LEFT JOIN (SELECT student_id, SUM(amount) paid FROM fee_payments WHERE status='Verified' GROUP BY student_id) p ON p.student_id=s.id
WHERE s.deleted_at IS NULL;
CREATE OR REPLACE VIEW v_branch_collection_daily AS
SELECT branch_id, paid_on AS collection_date, SUM(amount) AS total_collected, COUNT(*) AS receipts
FROM fee_payments WHERE status='Verified' GROUP BY branch_id, paid_on;
CREATE OR REPLACE VIEW v_expense_pending_approvals AS
SELECT e.*, c.name AS category_name FROM expenses e JOIN expense_categories c ON c.id=e.category_id WHERE e.status='Pending';
CREATE OR REPLACE VIEW v_staff_attendance_month AS
SELECT staff_id, DATE_FORMAT(attendance_date,'%Y-%m') AS period_ym,
       SUM(status='Present') AS present_days, SUM(status='Half day') AS half_days, SUM(status='Absent') AS absent_days, SUM(status='Leave') AS leave_days
FROM staff_attendance GROUP BY staff_id, DATE_FORMAT(attendance_date,'%Y-%m');
CREATE OR REPLACE VIEW v_lead_funnel AS
SELECT branch_id, status, COUNT(*) AS leads FROM leads GROUP BY branch_id, status;

-- Branch-scoped views (filtered by @erp_branch_id)
CREATE OR REPLACE VIEW `v_branch_branch_rent_payments` AS SELECT * FROM `branch_rent_payments` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_budgets` AS SELECT * FROM `budgets` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_document_sequences` AS SELECT * FROM `document_sequences` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_message_outbox` AS SELECT * FROM `message_outbox` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_audit_logs` AS SELECT * FROM `audit_logs` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_bank_deposits` AS SELECT * FROM `bank_deposits` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_expenses` AS SELECT * FROM `expenses` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_payroll_runs` AS SELECT * FROM `payroll_runs` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_staff` AS SELECT * FROM `staff` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_leads` AS SELECT * FROM `leads` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_students` AS SELECT * FROM `students` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_users` AS SELECT * FROM `users` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_admission_applications` AS SELECT * FROM `admission_applications` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_fee_payments` AS SELECT * FROM `fee_payments` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_leave_requests` AS SELECT * FROM `leave_requests` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_staff_attendance` AS SELECT * FROM `staff_attendance` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_staff_requests` AS SELECT * FROM `staff_requests` WHERE `branch_id` = fn_erp_branch_id();
CREATE OR REPLACE VIEW `v_branch_tasks` AS SELECT * FROM `tasks` WHERE `branch_id` = fn_erp_branch_id();

-- Own-records views
CREATE OR REPLACE VIEW v_my_profile AS
SELECT s.id AS staff_id, s.employee_code, s.name, s.phone, s.email, s.dob, s.gender, s.address,
       b.name AS branch_name, d.name AS department_name, dg.name AS designation_name,
       s.is_marketing, s.joined_on, s.monthly_admission_target, s.status
FROM staff s
JOIN branches b ON b.id = s.branch_id
JOIN departments d ON d.id = s.department_id
JOIN designations dg ON dg.id = s.designation_id
WHERE s.id = fn_erp_staff_id() AND s.deleted_at IS NULL;
CREATE OR REPLACE VIEW v_my_tasks AS
SELECT * FROM tasks WHERE staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_leave_requests AS
SELECT lr.*, lt.name AS leave_type_name
FROM leave_requests lr
JOIN leave_types lt ON lt.id = lr.leave_type_id
WHERE lr.staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_leave_balances AS
SELECT lb.*, lt.name AS leave_type_name, (lb.allotted - lb.used) AS remaining
FROM leave_balances lb
JOIN leave_types lt ON lt.id = lb.leave_type_id
WHERE lb.staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_requests AS
SELECT * FROM staff_requests WHERE staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_kpi AS
SELECT * FROM kpi_scores WHERE staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_salary AS
SELECT pr.period_ym, pr.paid_on, p.*
FROM payslips p
JOIN payroll_runs pr ON pr.id = p.payroll_run_id
WHERE p.staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_attendance AS
SELECT * FROM staff_attendance WHERE staff_id = fn_erp_staff_id();
CREATE OR REPLACE VIEW v_my_leads AS
SELECT * FROM leads WHERE assigned_staff_id = fn_erp_staff_id();
