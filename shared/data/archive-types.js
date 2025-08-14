/**
 * Student Archive Management - Data Types and Interfaces
 * Based on the business model from 学员.puml
 */

// ============================================================================
// ENUM CONSTANTS
// ============================================================================

/**
 * 学员类别 - Student Categories
 */
const STUDENT_CATEGORIES = {
  SOCIAL_PERSON: '社会人',
  UNIT_PERSON: '单位人',
  PROFESSIONAL_GRADUATE: '专业型研究生'
};

/**
 * 婚育情况 - Marital Status
 */
const MARITAL_STATUS = {
  MARRIED_NO_CHILDREN: '已婚未育',
  MARRIED_WITH_CHILDREN: '已婚已育',
  UNMARRIED: '未婚'
};

/**
 * 居住情况 - Living Situation
 */
const LIVING_SITUATION = {
  DORMITORY: '集体宿舍',
  LIVING_ALONE: '独居',
  FAMILY: '家庭'
};

/**
 * 学历提升 - Education Upgrade
 */
const EDUCATION_UPGRADE = {
  IN_SERVICE_GRADUATE: '在职研究生'
};

/**
 * 住培年级 - Residency Years
 */
const RESIDENCY_YEARS = {
  PRE_TRAINING: '入培前',
  R1: '规1',
  R2: '规2',
  R3: '规3',
  POST_GRADUATION: '结业后'
};

/**
 * 期刊级别 - Journal Levels
 */
const JOURNAL_LEVELS = {
  SCI: 'SCI',
  LEVEL_1: '一级',
  LEVEL_2: '二级',
  OTHER: '其他'
};

/**
 * 项目级别 - Project Levels
 */
const PROJECT_LEVELS = {
  NATIONAL: '国家级',
  PROVINCIAL: '省级',
  MUNICIPAL: '市级',
  SCHOOL: '校级',
  HOSPITAL: '院级'
};

/**
 * 考试总体状态 - Exam Overall Status
 */
const EXAM_OVERALL_STATUS = {
  PASSED: '通过',
  FAILED: '未通过'
};

/**
 * 考试单项状态 - Exam Component Status
 */
const EXAM_COMPONENT_STATUS = {
  PASSED: '通过',
  FAILED: '未通过'
};

/**
 * 性别 - Gender
 */
const GENDER = {
  MALE: '男',
  FEMALE: '女'
};

/**
 * 档案状态 - Archive Status
 */
const ARCHIVE_STATUS = {
  DRAFT: '草稿',
  PENDING_REVIEW: '待审核',
  APPROVED: '已通过',
  REJECTED: '已拒绝',
  REVISION_REQUIRED: '需要修改'
};

// ============================================================================
// DATA INTERFACES (JavaScript Objects with validation)
// ============================================================================

/**
 * 基本信息 - Basic Information
 */
class BasicInfo {
  constructor() {
    this.personalInfo = new PersonalInfo();
    this.trainingInfo = new TrainingInfo();
    this.activityStatistics = new ActivityStatistics();
  }
}

/**
 * 个人信息 - Personal Information
 */
class PersonalInfo {
  constructor() {
    this.name = '';
    this.gender = '';
    this.birthplace = '';
    this.workUnit = '';
    this.birthDate = '';
    this.graduationSchool = '';
    this.educationLevel = '';
    this.degree = '';
    this.contactInfo = '';
    this.employeeId = '';
    this.studentCategory = '';
    this.maritalStatus = '';
    this.livingSituation = '';
    this.educationUpgrade = null; // Optional
    this.position = '';
  }
}

/**
 * 培训信息 - Training Information
 */
class TrainingInfo {
  constructor() {
    this.trainingStartDate = '';
    this.trainingEndDate = '';
    this.department = '';
    this.isExcellentStudent = false;
    this.excellentStudentYear = null; // Optional, required if isExcellentStudent is true
  }
}

/**
 * 教学活动量统计 - Activity Statistics
 */
class ActivityStatistics {
  constructor() {
    this.activityCountsByYear = new Map(); // Map<ResidencyYear, number>
    this.specificActivities = []; // Array of specific teaching activities
    this.evaluationCounts = new Map(); // Map<ResidencyYear, number>
  }
}

/**
 * 教学成果 - Teaching Achievements
 */
class TeachingAchievements {
  constructor() {
    this.papers = []; // Array of TeachingPaper
    this.projects = []; // Array of TeachingProject
    this.awards = []; // Array of PersonalAward
    this.conferences = []; // Array of ConferenceParticipation
  }
}

/**
 * 教学论文 - Teaching Paper
 */
class TeachingPaper {
  constructor() {
    this.id = null;
    this.paperTitle = '';
    this.publicationJournal = '';
    this.publicationDate = '';
    this.isFirstAuthor = false;
    this.isCorrespondingAuthor = false;
    this.impactFactor = null;
    this.journalLevel = '';
    this.residencyYear = '';
  }
}

/**
 * 教学课题 - Teaching Project
 */
class TeachingProject {
  constructor() {
    this.id = null;
    this.projectName = '';
    this.projectType = '';
    this.projectDate = '';
    this.principalInvestigator = '';
    this.participationRanking = '';
    this.projectLevel = '';
    this.residencyYear = '';
  }
}

/**
 * 个人奖项 - Personal Award
 */
class PersonalAward {
  constructor() {
    this.id = null;
    this.awardName = '';
    this.issuingOrganization = '';
    this.date = '';
    this.awardLevel = '';
    this.residencyYear = '';
  }
}

/**
 * 参会记录 - Conference Participation
 */
class ConferenceParticipation {
  constructor() {
    this.id = null;
    this.date = '';
    this.conferenceName = '';
    this.organizingUnit = '';
    this.isSpeaking = false;
    this.conferenceLevel = '';
    this.residencyYear = '';
  }
}

/**
 * 考试结果 - Exam Results
 */
class ExamResults {
  constructor() {
    this.licensingExam = new LicensingExamResult();
    this.graduationExam = new GraduationExamResult();
  }
}

/**
 * 执业医师考试结果 - Licensing Exam Result
 */
class LicensingExamResult {
  constructor() {
    this.overallStatus = '';
    // If passed
    this.passingTime = null; // ResidencyYear
    this.theoryScore = null;
    // If failed
    this.skillsStatus = null; // ExamComponentStatus
    this.theoryStatus = null; // ExamComponentStatus
    this.skillsPassingTime = null; // ResidencyYear (if skills passed)
    this.totalSkillsAttempts = null;
    this.postTrainingSkillsAttempts = null;
    this.totalTheoryAttempts = null;
    this.postTrainingTheoryAttempts = null;
  }
}

/**
 * 结业考试结果 - Graduation Exam Result
 */
class GraduationExamResult {
  constructor() {
    this.overallPassed = null; // boolean
    // If passed
    this.passDescription = ''; // e.g., "首考通过" or "结业后第X次通过"
    this.passingScore = null;
    // If failed
    this.skillsPassingTime = null; // ResidencyYear
    this.skillsAttempts = null;
    this.theoryAttempts = null;
  }
}

/**
 * 档案数据 - Archive Data (Main container)
 */
class ArchiveData {
  constructor() {
    this.basicInfo = new BasicInfo();
    this.teachingAchievements = new TeachingAchievements();
    this.examResults = new ExamResults();
    this.metadata = new ArchiveMetadata();
  }
}

/**
 * 档案元数据 - Archive Metadata
 */
class ArchiveMetadata {
  constructor() {
    this.studentId = '';
    this.status = ARCHIVE_STATUS.DRAFT;
    this.completionPercentage = 0;
    this.lastModified = null;
    this.submissionDate = null;
    this.reviewDate = null;
    this.reviewComments = '';
    this.version = 1;
  }
}

/**
 * 完成状态 - Completion Status
 */
class CompletionStatus {
  constructor() {
    this.basicInfoComplete = false;
    this.achievementsComplete = false;
    this.examsComplete = false;
    this.overallPercentage = 0;
    this.requiredFieldsCount = 0;
    this.completedFieldsCount = 0;
  }
}

/**
 * 验证结果 - Validation Result
 */
class ValidationResult {
  constructor() {
    this.isValid = true;
    this.errors = []; // Array of ValidationError
    this.warnings = []; // Array of ValidationWarning
  }
}

/**
 * 验证错误 - Validation Error
 */
class ValidationError {
  constructor(field, message, code = null) {
    this.field = field;
    this.message = message;
    this.code = code;
    this.type = 'error';
  }
}

/**
 * 验证警告 - Validation Warning
 */
class ValidationWarning {
  constructor(field, message, code = null) {
    this.field = field;
    this.message = message;
    this.code = code;
    this.type = 'warning';
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

// Export all constants and classes
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    // Constants
    STUDENT_CATEGORIES,
    MARITAL_STATUS,
    LIVING_SITUATION,
    EDUCATION_UPGRADE,
    RESIDENCY_YEARS,
    JOURNAL_LEVELS,
    PROJECT_LEVELS,
    EXAM_OVERALL_STATUS,
    EXAM_COMPONENT_STATUS,
    GENDER,
    ARCHIVE_STATUS,
    
    // Classes
    BasicInfo,
    PersonalInfo,
    TrainingInfo,
    ActivityStatistics,
    TeachingAchievements,
    TeachingPaper,
    TeachingProject,
    PersonalAward,
    ConferenceParticipation,
    ExamResults,
    LicensingExamResult,
    GraduationExamResult,
    ArchiveData,
    ArchiveMetadata,
    CompletionStatus,
    ValidationResult,
    ValidationError,
    ValidationWarning
  };
} else {
  // Browser environment
  window.ArchiveTypes = {
    // Constants
    STUDENT_CATEGORIES,
    MARITAL_STATUS,
    LIVING_SITUATION,
    EDUCATION_UPGRADE,
    RESIDENCY_YEARS,
    JOURNAL_LEVELS,
    PROJECT_LEVELS,
    EXAM_OVERALL_STATUS,
    EXAM_COMPONENT_STATUS,
    GENDER,
    ARCHIVE_STATUS,
    
    // Classes
    BasicInfo,
    PersonalInfo,
    TrainingInfo,
    ActivityStatistics,
    TeachingAchievements,
    TeachingPaper,
    TeachingProject,
    PersonalAward,
    ConferenceParticipation,
    ExamResults,
    LicensingExamResult,
    GraduationExamResult,
    ArchiveData,
    ArchiveMetadata,
    CompletionStatus,
    ValidationResult,
    ValidationError,
    ValidationWarning
  };
}