// 学员考核数据模拟
const assessments = {
  // 学员考核记录
  studentAssessments: [
    {
      id: "assessment_001",
      studentId: "student_001",
      studentName: "张小明",
      teacherId: "teacher_001",
      teacherName: "李教授",
      department: "心内科",
      rotationId: "rotation_001",
      rotationPeriod: "2024年1月-3月",
      rotationNumber: 1, // 第几次轮转
      
      // 日常考核成绩
      dailyScores: [
        {
          id: "daily_001",
          date: "2024-01-15",
          score: 85,
          maxScore: 100,
          category: "临床技能",
          comments: "操作规范，态度认真",
          submittedAt: "2024-01-15 18:30:00"
        },
        {
          id: "daily_002", 
          date: "2024-01-30",
          score: 88,
          maxScore: 100,
          category: "理论知识",
          comments: "理论基础扎实，回答问题准确",
          submittedAt: "2024-01-30 17:45:00"
        },
        {
          id: "daily_003",
          date: "2024-02-15",
          score: 90,
          maxScore: 100,
          category: "病历书写",
          comments: "病历书写规范，诊断思路清晰",
          submittedAt: "2024-02-15 16:20:00"
        }
      ],
      
      // 出科考核成绩
      departmentExitScore: {
        id: "exit_001",
        score: 87,
        maxScore: 100,
        date: "2024-03-25",
        examiner: "李教授",
        category: "综合考核",
        components: {
          theoretical: { score: 85, weight: 0.4 }, // 理论考试
          practical: { score: 90, weight: 0.4 },   // 实践操作
          attitude: { score: 88, weight: 0.2 }     // 工作态度
        },
        comments: "学员在心内科轮转期间表现优秀，理论知识扎实，操作技能熟练，工作态度端正。建议继续保持。",
        submittedAt: "2024-03-25 15:30:00",
        status: "submitted"
      },
      
      canEdit: true,
      submissionStatus: "submitted",
      lastModified: "2024-03-25 15:30:00"
    },
    
    {
      id: "assessment_002",
      studentId: "student_001", 
      studentName: "张小明",
      teacherId: "teacher_001",
      teacherName: "李教授",
      department: "心内科",
      rotationId: "rotation_002",
      rotationPeriod: "2023年9月-11月",
      rotationNumber: 2, // 第二次轮转（历史记录）
      
      dailyScores: [
        {
          id: "daily_004",
          date: "2023-09-20",
          score: 78,
          maxScore: 100,
          category: "临床技能",
          comments: "初期适应阶段，需要加强练习",
          submittedAt: "2023-09-20 17:00:00"
        },
        {
          id: "daily_005",
          date: "2023-10-15",
          score: 82,
          maxScore: 100,
          category: "理论知识", 
          comments: "进步明显，继续努力",
          submittedAt: "2023-10-15 16:30:00"
        }
      ],
      
      departmentExitScore: {
        id: "exit_002",
        score: 80,
        maxScore: 100,
        date: "2023-11-28",
        examiner: "李教授",
        category: "综合考核",
        components: {
          theoretical: { score: 78, weight: 0.4 },
          practical: { score: 82, weight: 0.4 },
          attitude: { score: 85, weight: 0.2 }
        },
        comments: "首次轮转表现良好，基础知识需要进一步巩固。",
        submittedAt: "2023-11-28 14:20:00",
        status: "submitted"
      },
      
      canEdit: false, // 历史记录不可编辑
      submissionStatus: "submitted",
      lastModified: "2023-11-28 14:20:00"
    },

    {
      id: "assessment_003",
      studentId: "student_002",
      studentName: "李小红", 
      teacherId: "teacher_002",
      teacherName: "陈医生",
      department: "普外科",
      rotationId: "rotation_003",
      rotationPeriod: "2024年2月-4月",
      rotationNumber: 1,
      
      dailyScores: [
        {
          id: "daily_006",
          date: "2024-02-10",
          score: 83,
          maxScore: 100,
          category: "手术技能",
          comments: "手术操作认真，学习态度积极",
          submittedAt: "2024-02-10 18:00:00"
        }
      ],
      
      departmentExitScore: null, // 尚未完成出科考核
      
      canEdit: true,
      submissionStatus: "draft",
      lastModified: "2024-02-10 18:00:00"
    }
  ],

  // 考核统计数据
  assessmentStatistics: {
    "teacher_001": {
      totalStudents: 8,
      currentStudents: 1,
      averageScore: 84.5,
      passRate: 95.2,
      monthlyStats: {
        "2024-02": {
          assessmentsCompleted: 3,
          averageScore: 87.8,
          pendingAssessments: 1
        },
        "2024-01": {
          assessmentsCompleted: 5,
          averageScore: 82.1,
          pendingAssessments: 0
        }
      }
    },
    "teacher_002": {
      totalStudents: 6,
      currentStudents: 1, 
      averageScore: 81.2,
      passRate: 88.9,
      monthlyStats: {
        "2024-02": {
          assessmentsCompleted: 1,
          averageScore: 83.0,
          pendingAssessments: 2
        }
      }
    }
  },

  // 评价模板
  evaluationTemplates: {
    dailyAssessment: {
      categories: [
        { id: "clinical_skills", name: "临床技能", weight: 0.3 },
        { id: "theoretical_knowledge", name: "理论知识", weight: 0.3 },
        { id: "medical_records", name: "病历书写", weight: 0.2 },
        { id: "work_attitude", name: "工作态度", weight: 0.2 }
      ],
      scoreRange: { min: 0, max: 100 },
      passScore: 60
    },
    departmentExit: {
      components: [
        { id: "theoretical", name: "理论考试", weight: 0.4 },
        { id: "practical", name: "实践操作", weight: 0.4 },
        { id: "attitude", name: "工作态度", weight: 0.2 }
      ],
      scoreRange: { min: 0, max: 100 },
      passScore: 70
    }
  }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = assessments;
} else {
  window.assessmentsData = assessments;
}