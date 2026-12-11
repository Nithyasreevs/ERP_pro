-- ARROW Institute ERP — Role Database: arrow_student
-- Role: Student Portal (Own Records Only)
-- Derived automatically from `arrow_erp` by generate_role_dbs.py. Do not edit by hand.
-- Tables: 27 total (12 CORE, 15 SUPPORT)

DROP DATABASE IF EXISTS `arrow_student`;
CREATE DATABASE `arrow_student` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `arrow_student`;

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

-- ROLE-SUPPORT (parent, read-only)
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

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

-- ROLE-SUPPORT (parent, read-only)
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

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

-- ROLE-SUPPORT (parent, read-only)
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ROLE-SUPPORT (parent, read-only)';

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

SET FOREIGN_KEY_CHECKS = 1;

-- Session context helper functions (@erp_branch_id / @erp_staff_id / @erp_student_id)
CREATE FUNCTION fn_erp_student_id() RETURNS BIGINT UNSIGNED NO SQL SQL SECURITY INVOKER RETURN @erp_student_id;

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
CREATE OR REPLACE VIEW v_lead_funnel AS
SELECT branch_id, status, COUNT(*) AS leads FROM leads GROUP BY branch_id, status;

-- Own-records views
CREATE OR REPLACE VIEW v_my_profile AS
SELECT s.id AS student_id, s.student_code, s.admission_no, s.name, s.dob, s.gender,
       s.phone, s.email, s.parent_name, s.parent_phone, s.address,
       b.code AS branch_code, b.name AS branch_name,
       c.code AS course_code, c.name AS course_name,
       u.name AS university_name,
       s.current_year, s.from_semester, s.admission_date, s.status
FROM students s
JOIN branches b ON b.id = s.branch_id
JOIN courses c ON c.id = s.course_id
LEFT JOIN universities u ON u.id = s.university_id
WHERE s.id = fn_erp_student_id() AND s.deleted_at IS NULL;
CREATE OR REPLACE VIEW v_my_fees AS
SELECT sfp.id AS fee_plan_id, sfp.student_id, ft.code AS fee_code, ft.name AS fee_type,
       sfp.semester_no, sfp.amount_due, sfp.concession,
       (sfp.amount_due - sfp.concession) AS net_due, sfp.due_date,
       COALESCE(paid_tbl.paid_amount, 0) AS paid_amount,
       ((sfp.amount_due - sfp.concession) - COALESCE(paid_tbl.paid_amount, 0)) AS balance_amount
FROM student_fee_plans sfp
JOIN fee_types ft ON ft.id = sfp.fee_type_id
LEFT JOIN (
    SELECT student_id, fee_type_id, semester_no, SUM(amount) AS paid_amount
    FROM fee_payments
    WHERE status = 'Verified'
    GROUP BY student_id, fee_type_id, semester_no
) paid_tbl
  ON paid_tbl.student_id = sfp.student_id
 AND paid_tbl.fee_type_id = sfp.fee_type_id
 AND (paid_tbl.semester_no <=> sfp.semester_no)
WHERE sfp.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_fee_receipts AS
SELECT fp.id AS payment_id, fp.receipt_no, fp.paid_on, ft.name AS fee_type,
       fp.semester_no, fp.instalment_no, fp.amount, pm.name AS payment_mode,
       fp.reference_no, fp.status, fp.rejection_note
FROM fee_payments fp
JOIN fee_types ft ON ft.id = fp.fee_type_id
JOIN payment_modes pm ON pm.id = fp.payment_mode_id
WHERE fp.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_attendance AS
SELECT ca.id AS attendance_id, cl.class_date, cl.start_time, cl.class_type,
       sub.name AS subject_name, cl.topic, st.name AS teacher_name, ca.status
FROM class_attendance ca
JOIN classes cl ON cl.id = ca.class_id
JOIN subjects sub ON sub.id = cl.subject_id
JOIN staff st ON st.id = cl.teacher_id
WHERE ca.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_timetable AS
SELECT cl.id AS class_id, cl.class_date, cl.start_time, cl.year_no, cl.class_type,
       sub.name AS subject_name, cl.topic, st.name AS teacher_name, cl.status
FROM classes cl
JOIN students s ON s.branch_id = cl.branch_id AND s.course_id = cl.course_id AND s.current_year = cl.year_no
JOIN subjects sub ON sub.id = cl.subject_id
JOIN staff st ON st.id = cl.teacher_id
WHERE s.id = fn_erp_student_id() AND s.deleted_at IS NULL;
CREATE OR REPLACE VIEW v_my_hall_tickets AS
SELECT ht.id AS hall_ticket_id, ht.hall_ticket_no, ht.status, ht.issued_on,
       e.title AS exam_title, e.kind AS exam_kind, e.exam_date, e.status AS exam_status
FROM exam_hall_tickets ht
JOIN exams e ON e.id = ht.exam_id
WHERE ht.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_results AS
SELECT sc.id AS score_id, e.title AS exam_title, e.kind AS exam_kind, e.exam_date,
       sub.name AS subject_name, a.max_marks, a.pass_marks, sc.marks, sc.is_absent
FROM assessment_scores sc
JOIN assessments a ON a.id = sc.assessment_id
JOIN exams e ON e.id = a.exam_id
JOIN subjects sub ON sub.id = a.subject_id
WHERE sc.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_id_card AS
SELECT ic.id AS card_id, ic.card_no, ic.issued_on, ic.valid_till, ic.printed_on, ic.status,
       s.student_code, s.name AS student_name, b.name AS branch_name, c.name AS course_name
FROM student_id_cards ic
JOIN students s ON s.id = ic.student_id
JOIN branches b ON b.id = s.branch_id
JOIN courses c ON c.id = s.course_id
WHERE ic.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_queries AS
SELECT q.id AS query_id, q.subject, q.details, q.status, q.reply, q.replied_at, q.created_at
FROM student_queries q
WHERE q.student_id = fn_erp_student_id();
CREATE OR REPLACE VIEW v_my_placements AS
SELECT p.id AS placement_id, p.kind, COALESCE(pp.name, p.company_name) AS company_name,
       p.role_title, p.start_date, p.end_date, p.stipend_or_package, p.status, p.notes
FROM placements p
LEFT JOIN placement_partners pp ON pp.id = p.partner_id
WHERE p.student_id = fn_erp_student_id();

-- Controlled INSERT path for student queries (no direct table privileges)
DELIMITER //
CREATE PROCEDURE sp_submit_my_query(IN p_subject VARCHAR(200), IN p_details TEXT)
SQL SECURITY DEFINER
BEGIN
    DECLARE v_branch_id BIGINT UNSIGNED;
    IF @erp_student_id IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '@erp_student_id session variable is not set';
    END IF;
    SELECT branch_id INTO v_branch_id FROM students WHERE id = @erp_student_id AND deleted_at IS NULL;
    IF v_branch_id IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Student record not found';
    END IF;
    INSERT INTO student_queries (branch_id, student_id, subject, details, status)
    VALUES (v_branch_id, @erp_student_id, p_subject, p_details, 'Open');
END//
DELIMITER ;
