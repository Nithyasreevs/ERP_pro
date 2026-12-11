-- ARROW Institute ERP — Role Database: arrow_owner
-- Role: Owner (All Branches)
-- Derived automatically from `arrow_erp` by generate_role_dbs.py. Do not edit by hand.
-- Tables: 91 total (91 CORE, 0 SUPPORT)

DROP DATABASE IF EXISTS `arrow_owner`;
CREATE DATABASE `arrow_owner` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `arrow_owner`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ROLE-CORE
CREATE TABLE `academic_years` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(20) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `is_current` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  CONSTRAINT `academic_years_chk_1` CHECK ((`end_date` > `start_date`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `departments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(80) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `expense_categories` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(60) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `fee_types` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(60) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `incentive_rules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `rule_code` varchar(30) NOT NULL,
  `description` varchar(200) DEFAULT NULL,
  `value` decimal(10,2) NOT NULL,
  `value_type` enum('Percent of salary','Amount per admission','Fixed bonus','Min KPI score') NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `rule_code` (`rule_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `increment_tiers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `min_score` decimal(5,2) NOT NULL,
  `increment_pct` decimal(5,2) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `min_score` (`min_score`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `lead_sources` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(60) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `lookup_types` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(40) NOT NULL,
  `name` varchar(80) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `modules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(40) NOT NULL,
  `name` varchar(80) NOT NULL,
  `parent_module_id` bigint unsigned DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `parent_module_id` (`parent_module_id`),
  CONSTRAINT `modules_ibfk_1` FOREIGN KEY (`parent_module_id`) REFERENCES `modules` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `payment_modes` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(40) NOT NULL,
  `is_cash` tinyint(1) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `placement_partners` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `contact_person` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(120) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `sector` varchar(80) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `sop_rules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(30) NOT NULL,
  `name` varchar(255) NOT NULL,
  `fine_amount` decimal(10,2) NOT NULL,
  `applies_to` enum('All','Teacher','Marketing','Admin','Accountant') NOT NULL DEFAULT 'All',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  CONSTRAINT `sop_rules_chk_1` CHECK ((`fine_amount` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `universities` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(150) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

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

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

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

-- ROLE-CORE
CREATE TABLE `holidays` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned DEFAULT NULL,
  `holiday_date` date NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_hol` (`branch_id`,`holiday_date`),
  CONSTRAINT `holidays_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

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
CREATE TABLE `permissions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `module_id` bigint unsigned NOT NULL,
  `action` enum('view','create','edit','delete','approve','export') NOT NULL,
  `code` varchar(60) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  UNIQUE KEY `uq_perm` (`module_id`,`action`),
  CONSTRAINT `permissions_ibfk_1` FOREIGN KEY (`module_id`) REFERENCES `modules` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `role_modules` (
  `role_id` bigint unsigned NOT NULL,
  `module_id` bigint unsigned NOT NULL,
  `nav_group` varchar(60) NOT NULL,
  `menu_label` varchar(80) NOT NULL,
  `sort_order` smallint NOT NULL DEFAULT '0',
  PRIMARY KEY (`role_id`,`module_id`),
  KEY `module_id` (`module_id`),
  CONSTRAINT `role_modules_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `role_modules_ibfk_2` FOREIGN KEY (`module_id`) REFERENCES `modules` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `system_settings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned DEFAULT NULL,
  `setting_key` varchar(80) NOT NULL,
  `setting_value` varchar(500) NOT NULL,
  `data_type` enum('number','text','boolean','json') NOT NULL DEFAULT 'text',
  `description` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_set` (`branch_id`,`setting_key`),
  CONSTRAINT `system_settings_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `course_fee_structures` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `course_id` bigint unsigned NOT NULL,
  `fee_type_id` bigint unsigned NOT NULL,
  `academic_year_id` bigint unsigned DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `applies_per` enum('Year','Semester','One time') NOT NULL DEFAULT 'Year',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_fee` (`course_id`,`fee_type_id`,`academic_year_id`),
  KEY `fee_type_id` (`fee_type_id`),
  KEY `academic_year_id` (`academic_year_id`),
  CONSTRAINT `course_fee_structures_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `course_fee_structures_ibfk_2` FOREIGN KEY (`fee_type_id`) REFERENCES `fee_types` (`id`),
  CONSTRAINT `course_fee_structures_ibfk_3` FOREIGN KEY (`academic_year_id`) REFERENCES `academic_years` (`id`),
  CONSTRAINT `course_fee_structures_chk_1` CHECK ((`amount` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `course_universities` (
  `course_id` bigint unsigned NOT NULL,
  `university_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`course_id`,`university_id`),
  KEY `university_id` (`university_id`),
  CONSTRAINT `course_universities_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `course_universities_ibfk_2` FOREIGN KEY (`university_id`) REFERENCES `universities` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `inventory_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `item` varchar(150) NOT NULL,
  `category_id` bigint unsigned DEFAULT NULL,
  `quantity` int unsigned NOT NULL DEFAULT '0',
  `location` varchar(100) DEFAULT NULL,
  `item_condition` enum('Good','Needs repair','Damaged') NOT NULL DEFAULT 'Good',
  `added_on` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_inv` (`branch_id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `inventory_items_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `inventory_items_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `lookup_values` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `role_permissions` (
  `role_id` bigint unsigned NOT NULL,
  `permission_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`role_id`,`permission_id`),
  KEY `permission_id` (`permission_id`),
  CONSTRAINT `role_permissions_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `role_permissions_ibfk_2` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `subjects` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `course_id` bigint unsigned NOT NULL,
  `year_no` tinyint unsigned NOT NULL,
  `sem_no` tinyint unsigned DEFAULT NULL,
  `code` varchar(30) DEFAULT NULL,
  `name` varchar(150) NOT NULL,
  `subject_type` enum('Theory','Practical','Both') NOT NULL DEFAULT 'Theory',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_subject` (`course_id`,`year_no`,`name`),
  CONSTRAINT `subjects_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `practical_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `subject_id` bigint unsigned NOT NULL,
  `name` varchar(150) NOT NULL,
  `sort_order` smallint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_pi` (`subject_id`,`name`),
  CONSTRAINT `practical_items_ibfk_1` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `syllabus_topics` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `subject_id` bigint unsigned NOT NULL,
  `unit_no` smallint unsigned NOT NULL,
  `title` varchar(200) NOT NULL,
  `planned_week_no` smallint unsigned DEFAULT NULL,
  `topic_type` enum('Theory','Practical') NOT NULL DEFAULT 'Theory',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `subject_id` (`subject_id`),
  CONSTRAINT `syllabus_topics_ibfk_1` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `academic_calendar_events` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `event_type` enum('Holiday','Exam','Event','Meeting','Other') NOT NULL DEFAULT 'Event',
  `start_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `notes` varchar(255) DEFAULT NULL,
  `created_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_cal` (`branch_id`,`start_date`),
  KEY `created_by` (`created_by`),
  CONSTRAINT `academic_calendar_events_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `academic_calendar_events_ibfk_2` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `approval_actions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `entity_type` enum('fee_payment','expense','fine','leave','increment','incentive','requirement') NOT NULL,
  `entity_id` bigint unsigned NOT NULL,
  `action` enum('Approved','Rejected','Held','Escalated') NOT NULL,
  `acted_by` bigint unsigned NOT NULL,
  `remarks` varchar(255) DEFAULT NULL,
  `acted_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_appr` (`entity_type`,`entity_id`),
  KEY `acted_by` (`acted_by`),
  CONSTRAINT `approval_actions_ibfk_1` FOREIGN KEY (`acted_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `assessments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `exam_id` bigint unsigned NOT NULL,
  `subject_id` bigint unsigned NOT NULL,
  `max_marks` decimal(6,2) NOT NULL,
  `pass_marks` decimal(6,2) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_as` (`exam_id`,`subject_id`),
  KEY `subject_id` (`subject_id`),
  CONSTRAINT `assessments_ibfk_1` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`),
  CONSTRAINT `assessments_ibfk_2` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`),
  CONSTRAINT `assessments_chk_1` CHECK ((`max_marks` > 0))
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
CREATE TABLE `building_approvals` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `title` varchar(200) NOT NULL,
  `authority_id` bigint unsigned DEFAULT NULL,
  `applied_on` date DEFAULT NULL,
  `valid_till` date DEFAULT NULL,
  `status` enum('Applied','Approved','Rejected','Renewal due') NOT NULL DEFAULT 'Applied',
  `document_attachment_id` bigint unsigned DEFAULT NULL,
  `notes` text,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_ba` (`branch_id`,`valid_till`),
  KEY `authority_id` (`authority_id`),
  KEY `document_attachment_id` (`document_attachment_id`),
  CONSTRAINT `building_approvals_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `building_approvals_ibfk_2` FOREIGN KEY (`authority_id`) REFERENCES `lookup_values` (`id`),
  CONSTRAINT `building_approvals_ibfk_3` FOREIGN KEY (`document_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `id_card_settings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `subtitle` varchar(150) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `logo_attachment_id` bigint unsigned DEFAULT NULL,
  `validity_years` tinyint unsigned NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `branch_id` (`branch_id`),
  KEY `logo_attachment_id` (`logo_attachment_id`),
  CONSTRAINT `id_card_settings_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `id_card_settings_ibfk_2` FOREIGN KEY (`logo_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `maintenance_requests` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `area_or_equipment` varchar(150) NOT NULL,
  `issue` text NOT NULL,
  `reported_on` date NOT NULL,
  `assigned_to` varchar(120) DEFAULT NULL,
  `estimated_cost` decimal(12,2) DEFAULT NULL,
  `actual_cost` decimal(12,2) DEFAULT NULL,
  `status` enum('Open','In progress','Done') NOT NULL DEFAULT 'Open',
  `completed_on` date DEFAULT NULL,
  `photo_attachment_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_mr` (`branch_id`,`status`),
  KEY `photo_attachment_id` (`photo_attachment_id`),
  CONSTRAINT `maintenance_requests_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `maintenance_requests_ibfk_2` FOREIGN KEY (`photo_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `assignments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `teacher_id` bigint unsigned NOT NULL,
  `subject_id` bigint unsigned NOT NULL,
  `week_start` date NOT NULL,
  `title` varchar(200) NOT NULL,
  `details` text,
  `due_date` date NOT NULL,
  `remarks` varchar(255) DEFAULT NULL,
  `updated_on` date DEFAULT NULL,
  `proof_attachment_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_asg` (`branch_id`,`week_start`),
  KEY `teacher_id` (`teacher_id`),
  KEY `subject_id` (`subject_id`),
  KEY `proof_attachment_id` (`proof_attachment_id`),
  CONSTRAINT `assignments_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `assignments_ibfk_2` FOREIGN KEY (`teacher_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `assignments_ibfk_3` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`),
  CONSTRAINT `assignments_ibfk_4` FOREIGN KEY (`proof_attachment_id`) REFERENCES `attachments` (`id`)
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
CREATE TABLE `classes` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `class_date` date NOT NULL,
  `start_time` time NOT NULL,
  `course_id` bigint unsigned NOT NULL,
  `year_no` tinyint unsigned NOT NULL,
  `subject_id` bigint unsigned NOT NULL,
  `teacher_id` bigint unsigned NOT NULL,
  `topic` varchar(200) DEFAULT NULL,
  `class_type` enum('Theory','Practical') NOT NULL DEFAULT 'Theory',
  `status` enum('Planned','Done','Not done') NOT NULL DEFAULT 'Planned',
  `total_students` smallint unsigned NOT NULL DEFAULT '0',
  `present_count` smallint unsigned NOT NULL DEFAULT '0',
  `proof_attachment_id` bigint unsigned DEFAULT NULL,
  `status_updated_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_cls` (`branch_id`,`class_date`),
  KEY `ix_cls_t` (`teacher_id`,`class_date`),
  KEY `course_id` (`course_id`),
  KEY `subject_id` (`subject_id`),
  KEY `proof_attachment_id` (`proof_attachment_id`),
  CONSTRAINT `classes_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `classes_ibfk_2` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `classes_ibfk_3` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`),
  CONSTRAINT `classes_ibfk_4` FOREIGN KEY (`teacher_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `classes_ibfk_5` FOREIGN KEY (`proof_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `class_attendance` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `class_id` bigint unsigned NOT NULL,
  `student_id` bigint unsigned NOT NULL,
  `status` enum('Present','Absent','Late','Leave') NOT NULL DEFAULT 'Present',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ca` (`class_id`,`student_id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `class_attendance_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`),
  CONSTRAINT `class_attendance_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `distribution_logs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `dist_date` date NOT NULL,
  `item` enum('Pamphlets','Visiting cards','Enquiry forms') NOT NULL,
  `quantity` int unsigned NOT NULL,
  `staff_id` bigint unsigned DEFAULT NULL,
  `area` varchar(200) NOT NULL,
  `forms_returned` int unsigned NOT NULL DEFAULT '0',
  `notes` text,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `branch_id` (`branch_id`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `distribution_logs_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `distribution_logs_ibfk_2` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `exam_checklist_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `exam_id` bigint unsigned NOT NULL,
  `item` varchar(200) NOT NULL,
  `is_done` tinyint(1) NOT NULL DEFAULT '0',
  `attachment_id` bigint unsigned DEFAULT NULL,
  `done_on` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `exam_id` (`exam_id`),
  KEY `attachment_id` (`attachment_id`),
  CONSTRAINT `exam_checklist_items_ibfk_1` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`),
  CONSTRAINT `exam_checklist_items_ibfk_2` FOREIGN KEY (`attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `exams` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `title` varchar(200) NOT NULL,
  `kind` enum('University','Internal','Practical') NOT NULL,
  `course_id` bigint unsigned DEFAULT NULL,
  `year_no` tinyint unsigned DEFAULT NULL,
  `exam_date` date NOT NULL,
  `status` enum('Upcoming','Pending docs','Ready','Completed','Cancelled') NOT NULL DEFAULT 'Upcoming',
  `owner_staff_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_exam` (`branch_id`,`exam_date`),
  KEY `course_id` (`course_id`),
  KEY `owner_staff_id` (`owner_staff_id`),
  CONSTRAINT `exams_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `exams_ibfk_2` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `exams_ibfk_3` FOREIGN KEY (`owner_staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `exam_hall_tickets` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `exam_id` bigint unsigned NOT NULL,
  `student_id` bigint unsigned NOT NULL,
  `hall_ticket_no` varchar(30) DEFAULT NULL,
  `status` enum('Pending','Issued','Withheld') NOT NULL DEFAULT 'Pending',
  `issued_on` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ht` (`exam_id`,`student_id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `exam_hall_tickets_ibfk_1` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`),
  CONSTRAINT `exam_hall_tickets_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`)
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
CREATE TABLE `field_gps_points` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `recorded_at` datetime NOT NULL,
  `latitude` decimal(10,7) NOT NULL,
  `longitude` decimal(10,7) NOT NULL,
  `place` varchar(200) DEFAULT NULL,
  `purpose` varchar(200) DEFAULT NULL,
  `point_type` enum('Check-in','Check-out','Visit','Live') NOT NULL DEFAULT 'Visit',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_gps` (`staff_id`,`recorded_at`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `field_gps_points_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `field_gps_points_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `field_visit_logs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `staff_id` bigint unsigned NOT NULL,
  `visit_date` date NOT NULL,
  `area` varchar(200) NOT NULL,
  `students_met` smallint unsigned NOT NULL DEFAULT '0',
  `details_collected` smallint unsigned NOT NULL DEFAULT '0',
  `km_covered` decimal(7,1) NOT NULL DEFAULT '0.0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_fvl` (`branch_id`,`visit_date`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `field_visit_logs_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `field_visit_logs_ibfk_2` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `field_visit_students` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `visit_log_id` bigint unsigned NOT NULL,
  `student_name` varchar(120) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `status` enum('New','Contacted','Interested','Admitted','Not interested') NOT NULL DEFAULT 'New',
  `lead_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `visit_log_id` (`visit_log_id`),
  KEY `lead_id` (`lead_id`),
  CONSTRAINT `field_visit_students_ibfk_1` FOREIGN KEY (`visit_log_id`) REFERENCES `field_visit_logs` (`id`),
  CONSTRAINT `field_visit_students_ibfk_2` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `issues` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `title` varchar(255) NOT NULL,
  `category_id` bigint unsigned DEFAULT NULL,
  `details` text,
  `priority` enum('Low','Medium','High') NOT NULL DEFAULT 'Medium',
  `status` enum('Open','In progress','Resolved','Closed') NOT NULL DEFAULT 'Open',
  `raised_by` bigint unsigned DEFAULT NULL,
  `assigned_to` bigint unsigned DEFAULT NULL,
  `raised_on` date NOT NULL,
  `resolved_on` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_issue` (`branch_id`,`status`),
  KEY `category_id` (`category_id`),
  KEY `raised_by` (`raised_by`),
  KEY `assigned_to` (`assigned_to`),
  CONSTRAINT `issues_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `issues_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `lookup_values` (`id`),
  CONSTRAINT `issues_ibfk_3` FOREIGN KEY (`raised_by`) REFERENCES `staff` (`id`),
  CONSTRAINT `issues_ibfk_4` FOREIGN KEY (`assigned_to`) REFERENCES `staff` (`id`)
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
CREATE TABLE `marketing_targets` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `period_ym` char(7) NOT NULL,
  `target_admissions` smallint unsigned NOT NULL,
  `target_visits` smallint unsigned NOT NULL DEFAULT '20',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_mt` (`staff_id`,`period_ym`),
  CONSTRAINT `marketing_targets_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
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

-- ROLE-CORE
CREATE TABLE `placements` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `student_id` bigint unsigned NOT NULL,
  `partner_id` bigint unsigned DEFAULT NULL,
  `kind` enum('Placement','Internship','Training') NOT NULL,
  `company_name` varchar(150) DEFAULT NULL,
  `role_title` varchar(100) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `stipend_or_package` decimal(12,2) DEFAULT NULL,
  `status` enum('Planned','Ongoing','Completed','Selected','Rejected') NOT NULL DEFAULT 'Planned',
  `notes` text,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_pl` (`branch_id`,`kind`,`status`),
  KEY `student_id` (`student_id`),
  KEY `partner_id` (`partner_id`),
  CONSTRAINT `placements_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `placements_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `placements_ibfk_3` FOREIGN KEY (`partner_id`) REFERENCES `placement_partners` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `practical_schedules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `practical_item_id` bigint unsigned NOT NULL,
  `teacher_id` bigint unsigned NOT NULL,
  `due_date` date NOT NULL,
  `status` enum('Planned','Done','Overdue') NOT NULL DEFAULT 'Planned',
  `completed_on` date DEFAULT NULL,
  `proof_attachment_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_ps` (`branch_id`,`due_date`),
  KEY `practical_item_id` (`practical_item_id`),
  KEY `teacher_id` (`teacher_id`),
  KEY `proof_attachment_id` (`proof_attachment_id`),
  CONSTRAINT `practical_schedules_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `practical_schedules_ibfk_2` FOREIGN KEY (`practical_item_id`) REFERENCES `practical_items` (`id`),
  CONSTRAINT `practical_schedules_ibfk_3` FOREIGN KEY (`teacher_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `practical_schedules_ibfk_4` FOREIGN KEY (`proof_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `purchase_requirements` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `item` varchar(150) NOT NULL,
  `quantity` int unsigned NOT NULL,
  `reason` text,
  `needed_by` date DEFAULT NULL,
  `priority` enum('Low','Medium','High') NOT NULL DEFAULT 'Medium',
  `status` enum('Requested','Approved','Purchased','Rejected') NOT NULL DEFAULT 'Requested',
  `requested_by` bigint unsigned DEFAULT NULL,
  `approved_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_pr` (`branch_id`,`status`),
  KEY `requested_by` (`requested_by`),
  KEY `approved_by` (`approved_by`),
  CONSTRAINT `purchase_requirements_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `purchase_requirements_ibfk_2` FOREIGN KEY (`requested_by`) REFERENCES `users` (`id`),
  CONSTRAINT `purchase_requirements_ibfk_3` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `school_visits` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `school_name` varchar(200) NOT NULL,
  `visit_date` date NOT NULL,
  `contact_person` varchar(100) DEFAULT NULL,
  `contact_phone` varchar(20) DEFAULT NULL,
  `staff_id` bigint unsigned DEFAULT NULL,
  `students_reached` smallint unsigned NOT NULL DEFAULT '0',
  `outcome` enum('Follow-up','Interested','Seminar booked','Not interested') NOT NULL DEFAULT 'Follow-up',
  `notes` text,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_sv` (`branch_id`,`visit_date`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `school_visits_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `school_visits_ibfk_2` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `staff_subject_assignments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `subject_id` bigint unsigned NOT NULL,
  `course_id` bigint unsigned NOT NULL,
  `year_no` tinyint unsigned NOT NULL,
  `academic_year_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ssa` (`staff_id`,`subject_id`,`course_id`,`year_no`),
  KEY `subject_id` (`subject_id`),
  KEY `course_id` (`course_id`),
  KEY `academic_year_id` (`academic_year_id`),
  CONSTRAINT `staff_subject_assignments_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `staff_subject_assignments_ibfk_2` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`),
  CONSTRAINT `staff_subject_assignments_ibfk_3` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `staff_subject_assignments_ibfk_4` FOREIGN KEY (`academic_year_id`) REFERENCES `academic_years` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `syllabus_completions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `topic_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `teacher_id` bigint unsigned NOT NULL,
  `completed_on` date NOT NULL,
  `proof_attachment_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_sc` (`topic_id`,`branch_id`),
  KEY `branch_id` (`branch_id`),
  KEY `teacher_id` (`teacher_id`),
  KEY `proof_attachment_id` (`proof_attachment_id`),
  CONSTRAINT `syllabus_completions_ibfk_1` FOREIGN KEY (`topic_id`) REFERENCES `syllabus_topics` (`id`),
  CONSTRAINT `syllabus_completions_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `syllabus_completions_ibfk_3` FOREIGN KEY (`teacher_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `syllabus_completions_ibfk_4` FOREIGN KEY (`proof_attachment_id`) REFERENCES `attachments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `tele_call_logs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `log_date` date NOT NULL,
  `staff_id` bigint unsigned NOT NULL,
  `calls_made` smallint unsigned NOT NULL DEFAULT '0',
  `enquiries` smallint unsigned NOT NULL DEFAULT '0',
  `admissions` smallint unsigned NOT NULL DEFAULT '0',
  `notes` text,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tele` (`staff_id`,`log_date`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `tele_call_logs_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `tele_call_logs_ibfk_2` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `fines` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `branch_id` bigint unsigned NOT NULL,
  `rule_id` bigint unsigned DEFAULT NULL,
  `reason` varchar(255) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `fine_date` date NOT NULL,
  `auto_generated` tinyint(1) NOT NULL DEFAULT '1',
  `status` enum('Proposed','Approved','Rejected','Disputed','Waived') NOT NULL DEFAULT 'Proposed',
  `approved_by` bigint unsigned DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL,
  `dispute_reason` text,
  `disputed_at` datetime DEFAULT NULL,
  `resolved_by` bigint unsigned DEFAULT NULL,
  `resolved_at` datetime DEFAULT NULL,
  `resolution_note` varchar(255) DEFAULT NULL,
  `dedupe_key` varchar(100) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `dedupe_key` (`dedupe_key`),
  KEY `ix_fine` (`staff_id`,`fine_date`),
  KEY `ix_fine_b` (`branch_id`,`status`),
  KEY `rule_id` (`rule_id`),
  KEY `approved_by` (`approved_by`),
  KEY `resolved_by` (`resolved_by`),
  CONSTRAINT `fines_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `fines_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `fines_ibfk_3` FOREIGN KEY (`rule_id`) REFERENCES `sop_rules` (`id`),
  CONSTRAINT `fines_ibfk_4` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`),
  CONSTRAINT `fines_ibfk_5` FOREIGN KEY (`resolved_by`) REFERENCES `users` (`id`),
  CONSTRAINT `fines_chk_1` CHECK ((`amount` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `lead_followups` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `lead_id` bigint unsigned NOT NULL,
  `staff_id` bigint unsigned NOT NULL,
  `followup_date` date NOT NULL,
  `mode` enum('Call','Visit','WhatsApp','Other') NOT NULL DEFAULT 'Call',
  `outcome` varchar(120) DEFAULT NULL,
  `note` text,
  `next_follow_up` date DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `lead_id` (`lead_id`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `lead_followups_ibfk_1` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`),
  CONSTRAINT `lead_followups_ibfk_2` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

-- ROLE-CORE
CREATE TABLE `referrals` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `referral_date` date NOT NULL,
  `referred_by_name` varchar(120) NOT NULL,
  `referred_by_phone` varchar(20) DEFAULT NULL,
  `referred_name` varchar(120) NOT NULL,
  `referred_phone` varchar(20) DEFAULT NULL,
  `course_id` bigint unsigned DEFAULT NULL,
  `staff_id` bigint unsigned DEFAULT NULL,
  `status` enum('New','Contacted','Admitted','Not interested') NOT NULL DEFAULT 'New',
  `lead_id` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `branch_id` (`branch_id`),
  KEY `course_id` (`course_id`),
  KEY `staff_id` (`staff_id`),
  KEY `lead_id` (`lead_id`),
  CONSTRAINT `referrals_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `referrals_ibfk_2` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `referrals_ibfk_3` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `referrals_ibfk_4` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-CORE';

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
CREATE TABLE `student_enrollments` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint unsigned NOT NULL,
  `academic_year_id` bigint unsigned NOT NULL,
  `year_no` tinyint unsigned NOT NULL,
  `status` enum('Active','Promoted','Detained','Completed') NOT NULL DEFAULT 'Active',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_enr` (`student_id`,`academic_year_id`),
  KEY `academic_year_id` (`academic_year_id`),
  CONSTRAINT `student_enrollments_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `student_enrollments_ibfk_2` FOREIGN KEY (`academic_year_id`) REFERENCES `academic_years` (`id`)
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
CREATE TABLE `student_queries` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `branch_id` bigint unsigned NOT NULL,
  `student_id` bigint unsigned NOT NULL,
  `subject` varchar(200) NOT NULL,
  `details` text,
  `status` enum('Open','In progress','Resolved') NOT NULL DEFAULT 'Open',
  `assigned_to` bigint unsigned DEFAULT NULL,
  `reply` text,
  `replied_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_sq` (`branch_id`,`status`),
  KEY `student_id` (`student_id`),
  KEY `assigned_to` (`assigned_to`),
  CONSTRAINT `student_queries_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`),
  CONSTRAINT `student_queries_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `student_queries_ibfk_3` FOREIGN KEY (`assigned_to`) REFERENCES `staff` (`id`)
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
CREATE TABLE `assessment_scores` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `assessment_id` bigint unsigned NOT NULL,
  `student_id` bigint unsigned NOT NULL,
  `marks` decimal(6,2) DEFAULT NULL,
  `is_absent` tinyint(1) NOT NULL DEFAULT '0',
  `entered_by` bigint unsigned DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_asc` (`assessment_id`,`student_id`),
  KEY `student_id` (`student_id`),
  KEY `entered_by` (`entered_by`),
  CONSTRAINT `assessment_scores_ibfk_1` FOREIGN KEY (`assessment_id`) REFERENCES `assessments` (`id`),
  CONSTRAINT `assessment_scores_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `assessment_scores_ibfk_3` FOREIGN KEY (`entered_by`) REFERENCES `users` (`id`)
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
CREATE TABLE `staff_decisions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `staff_id` bigint unsigned NOT NULL,
  `decision_type` enum('Increment','Incentive') NOT NULL,
  `period` varchar(7) NOT NULL,
  `kpi_score` decimal(5,2) DEFAULT NULL,
  `pct` decimal(5,2) DEFAULT NULL,
  `amount` decimal(12,2) DEFAULT NULL,
  `old_salary` decimal(12,2) DEFAULT NULL,
  `new_salary` decimal(12,2) DEFAULT NULL,
  `status` enum('Approved','Held','Skipped') NOT NULL,
  `decided_by` bigint unsigned NOT NULL,
  `decided_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_sd` (`staff_id`,`decision_type`,`period`),
  KEY `decided_by` (`decided_by`),
  CONSTRAINT `staff_decisions_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`id`),
  CONSTRAINT `staff_decisions_ibfk_2` FOREIGN KEY (`decided_by`) REFERENCES `users` (`id`)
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
CREATE OR REPLACE VIEW v_fines_pending AS
SELECT f.*, st.name AS staff_name FROM fines f JOIN staff st ON st.id=f.staff_id WHERE f.status IN ('Proposed','Disputed');
