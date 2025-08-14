# Requirements Document

## Introduction

This feature enhances the student profile page to provide comprehensive archive management functionality for residency training students. The system allows students to view, edit, save, and submit their personal archives for administrative review. The archive system follows the business model defined in the student class diagram and supports detailed tracking of academic achievements, exam results, and personal information throughout the residency training period.

## Requirements

### Requirement 1

**User Story:** As a residency training student, I want to manage my complete personal archive information, so that I can maintain accurate records for administrative review and graduation requirements.

#### Acceptance Criteria

1. WHEN a student accesses the profile page THEN the system SHALL display all archive categories including basic information, teaching achievements, and exam records
2. WHEN a student views their archive THEN the system SHALL show completion percentage and submission status for each category
3. WHEN a student edits archive information THEN the system SHALL validate data according to business model constraints
4. WHEN a student saves changes THEN the system SHALL store draft information locally before submission

### Requirement 2

**User Story:** As a residency training student, I want to edit and maintain my basic personal information, so that my profile reflects accurate demographic and training details.

#### Acceptance Criteria

1. WHEN a student edits basic information THEN the system SHALL provide fields for gender, birthplace, work unit, birth date, graduation school, education level, degree, contact information, employee ID, training start/end dates, excellent student status, department, and position
2. WHEN a student selects student category THEN the system SHALL offer options: social person, unit person, professional graduate student
3. WHEN a student updates marital status THEN the system SHALL provide options: married with children, married without children, unmarried
4. WHEN a student updates living situation THEN the system SHALL provide options: dormitory, living alone, family
5. IF a student is marked as excellent THEN the system SHALL require selection of residency year when excellence was achieved

### Requirement 3

**User Story:** As a residency training student, I want to record and manage my teaching achievements including papers, projects, awards, and conference participation, so that I can document my academic progress during residency training.

#### Acceptance Criteria

1. WHEN a student adds a teaching paper THEN the system SHALL require paper title, publication journal, publication date, first author status, corresponding author status, impact factor, journal level (SCI, Level 1, Level 2, Other), and corresponding residency year
2. WHEN a student adds a teaching project THEN the system SHALL require project name, project type, project date, principal investigator, participation ranking, project level (National, Provincial, Municipal, School, Hospital), and corresponding residency year
3. WHEN a student adds a personal award THEN the system SHALL require award name, issuing organization, date, award level (National, Provincial, Municipal, School, Hospital), and corresponding residency year
4. WHEN a student adds conference participation THEN the system SHALL require date, conference name, organizing unit, speaking status, conference level (National, Provincial, Municipal, School, Hospital), and corresponding residency year
5. WHEN a student views achievements THEN the system SHALL support filtering by residency year (pre-training, R1, R2, R3, post-graduation)

### Requirement 4

**User Story:** As a residency training student, I want to record my medical licensing exam results with detailed status tracking, so that I can maintain accurate records of my certification progress.

#### Acceptance Criteria

1. WHEN a student records licensing exam results THEN the system SHALL track overall status (passed/failed) and individual component status for skills and theory
2. IF the licensing exam is passed THEN the system SHALL require passing time (residency year) and theory knowledge score
3. IF the licensing exam is failed with skills passed and theory failed THEN the system SHALL require skills passing time (pre-training, R1, R2, R3, post-graduation), total theory exam attempts, and post-training theory exam attempts
4. IF the licensing exam is failed with both components failed THEN the system SHALL require total skills exam attempts, post-training skills exam attempts, total theory exam attempts, and post-training theory exam attempts
5. WHEN exam status is updated THEN the system SHALL validate that attempt counts are logical and consistent

### Requirement 5

**User Story:** As a residency training student, I want to record my graduation exam results with detailed pass/fail tracking, so that I can document my final certification status.

#### Acceptance Criteria

1. WHEN a student records graduation exam results THEN the system SHALL track overall pass/fail status
2. IF the graduation exam is passed THEN the system SHALL require pass description (first attempt pass or post-graduation year and attempt number) and passing score
3. IF the graduation exam is failed THEN the system SHALL require skills operation passing time (residency year), skills operation exam attempts, and theory knowledge exam attempts
4. WHEN graduation exam results are entered THEN the system SHALL validate score ranges and attempt counts

### Requirement 6

**User Story:** As a residency training student, I want to submit my complete archive for administrative review, so that administrators can verify and approve my training records.

#### Acceptance Criteria

1. WHEN a student submits their archive THEN the system SHALL validate that all required fields are completed
2. WHEN an archive is submitted THEN the system SHALL change status to "pending review" and prevent further editing
3. WHEN an archive is submitted THEN the system SHALL notify administrators of the submission
4. WHEN an administrator reviews an archive THEN the system SHALL support approval, rejection, or request for modifications
5. IF an archive is rejected THEN the system SHALL allow the student to edit and resubmit

### Requirement 7

**User Story:** As a residency training student, I want to save draft versions of my archive information, so that I can work on my records incrementally without losing progress.

#### Acceptance Criteria

1. WHEN a student makes changes to archive information THEN the system SHALL provide a save draft option
2. WHEN a student saves a draft THEN the system SHALL store changes locally and show save confirmation
3. WHEN a student returns to the archive page THEN the system SHALL restore previously saved draft information
4. WHEN a student has unsaved changes THEN the system SHALL warn before navigation away from the page

### Requirement 8

**User Story:** As a residency training student, I want to view my teaching activity statistics organized by residency year, so that I can track my participation and progress throughout training.

#### Acceptance Criteria

1. WHEN a student views teaching activities THEN the system SHALL display activity counts by residency year (pre-training, R1, R2, R3, post-graduation)
2. WHEN a student views activity details THEN the system SHALL show specific teaching activities participated in
3. WHEN activity statistics are calculated THEN the system SHALL include both participation count and evaluation completion count
4. WHEN activities are displayed THEN the system SHALL support filtering and sorting by year and activity type