// 考试数据模拟
const exams = {
  // 考试列表
  examList: [
    {
      id: "exam_001",
      title: "2024年第一季度日常考核",
      type: "daily",
      subject: "内科学",
      department: "心内科",
      date: "2024-03-15",
      startTime: "09:00",
      endTime: "11:00",
      duration: 120,
      totalQuestions: 50,
      totalScore: 100,
      passingScore: 60,
      status: "completed",
      participants: ["student_001"],
      createdBy: "teacher_001",
      examCode: "EXAM2024001"
    },
    {
      id: "exam_002",
      title: "普外科出科考核",
      type: "rotation",
      subject: "外科学",
      department: "普外科", 
      date: "2024-04-30",
      startTime: "14:00",
      endTime: "16:30",
      duration: 150,
      totalQuestions: 60,
      totalScore: 100,
      passingScore: 70,
      status: "scheduled",
      participants: ["student_002"],
      createdBy: "teacher_002",
      examCode: "EXAM2024002"
    },
    {
      id: "exam_003",
      title: "2024年度综合考核",
      type: "annual",
      subject: "综合医学",
      department: "教学管理科",
      date: "2024-12-15",
      startTime: "09:00", 
      endTime: "12:00",
      duration: 180,
      totalQuestions: 100,
      totalScore: 100,
      passingScore: 75,
      status: "planned",
      participants: ["student_001", "student_002"],
      createdBy: "admin_001",
      examCode: "EXAM2024003"
    },
    {
      id: "exam_004",
      title: "执业医师模拟考试",
      type: "mock_practitioner",
      subject: "临床医学综合",
      department: "教学管理科",
      date: "2024-05-20",
      startTime: "09:00",
      endTime: "17:00", 
      duration: 480,
      totalQuestions: 400,
      totalScore: 600,
      passingScore: 360,
      status: "open",
      participants: [],
      createdBy: "admin_001",
      examCode: "MOCK2024001"
    },
    {
      id: "exam_005",
      title: "结业考试模拟测试",
      type: "mock_graduation",
      subject: "专业综合",
      department: "教学管理科", 
      date: "2024-08-15",
      startTime: "09:00",
      endTime: "12:00",
      duration: 180,
      totalQuestions: 120,
      totalScore: 100,
      passingScore: 80,
      status: "planned",
      participants: [],
      createdBy: "admin_001", 
      examCode: "GRAD2024001"
    }
  ],

  // 考试成绩
  examResults: [
    {
      id: "result_001",
      examId: "exam_001",
      studentId: "student_001",
      score: 85,
      percentage: 85,
      rank: 1,
      totalParticipants: 1,
      passed: true,
      submittedAt: "2024-03-15 10:45:00",
      gradedAt: "2024-03-15 12:00:00",
      feedback: "表现优秀，基础知识扎实，临床思维清晰。",
      detailedScores: {
        "基础理论": 28,
        "临床应用": 32,
        "病例分析": 25
      }
    }
  ],

  // 成绩统计
  gradeStatistics: {
    student_001: {
      dailyExams: {
        total: 3,
        passed: 3,
        averageScore: 82.3,
        bestScore: 85,
        worstScore: 78
      },
      rotationExams: {
        total: 2,
        passed: 2, 
        averageScore: 79.5,
        bestScore: 83,
        worstScore: 76
      },
      annualExams: {
        total: 0,
        passed: 0,
        averageScore: 0,
        bestScore: 0,
        worstScore: 0
      },
      overallRanking: {
        currentRank: 3,
        totalStudents: 25,
        percentile: 88
      }
    },
    student_002: {
      dailyExams: {
        total: 2,
        passed: 1,
        averageScore: 65.5,
        bestScore: 72,
        worstScore: 59
      },
      rotationExams: {
        total: 1,
        passed: 1,
        averageScore: 74,
        bestScore: 74,
        worstScore: 74
      },
      annualExams: {
        total: 0,
        passed: 0,
        averageScore: 0,
        bestScore: 0,
        worstScore: 0
      },
      overallRanking: {
        currentRank: 15,
        totalStudents: 25,
        percentile: 40
      }
    }
  },

  // 题库考试（来自外部系统）
  questionBankExams: [
    {
      id: "qb_exam_001",
      title: "内科学综合测试",
      source: "国家题库系统",
      receivedAt: "2024-02-10",
      deadline: "2024-02-25",
      targetStudents: ["student_001"],
      status: "pending_distribution",
      examCode: "QB2024001",
      difficulty: "intermediate"
    },
    {
      id: "qb_exam_002", 
      title: "外科学基础测试",
      source: "国家题库系统",
      receivedAt: "2024-02-12",
      deadline: "2024-02-28",
      targetStudents: ["student_002"],
      status: "distributed",
      examCode: "QB2024002",
      difficulty: "basic"
    }
  ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = exams;
} else {
  window.examsData = exams;
}