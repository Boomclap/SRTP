// 教学活动数据模拟
const activities = {
  // 教学活动列表
  teachingActivities: [
    {
      id: "activity_001",
      title: "心血管疾病诊疗规范讲座",
      type: "lecture",
      category: "规培1",
      date: "2024-02-15",
      time: "14:00-16:00",
      location: "学术报告厅A",
      teacher: "李教授",
      teacherId: "teacher_001",
      department: "心内科",
      participants: ["student_001"],
      maxParticipants: 50,
      status: "completed",
      description: "针对规培一年级学员，讲解心血管疾病的基本诊疗规范和临床路径。",
      materials: ["PPT课件", "病例资料"],
      evaluationRequired: true,
      evaluationDeadline: "2024-02-20",
      qrCode: "QR_ACT_001"
    },
    {
      id: "activity_002", 
      title: "外科基本技能操作训练",
      type: "practice",
      category: "规培2",
      date: "2024-02-18",
      time: "09:00-12:00", 
      location: "技能培训中心",
      teacher: "陈医生",
      teacherId: "teacher_002",
      department: "普外科",
      participants: ["student_002"],
      maxParticipants: 20,
      status: "ongoing",
      description: "外科基本操作技能训练，包括缝合、打结、切开等基础技能。",
      materials: ["操作指南", "评分标准"],
      evaluationRequired: true,
      evaluationDeadline: "2024-02-25",
      qrCode: "QR_ACT_002"
    },
    {
      id: "activity_003",
      title: "疑难病例讨论会",
      type: "discussion", 
      category: "规培3",
      date: "2024-02-20",
      time: "15:30-17:30",
      location: "会议室B",
      teacher: "王导师",
      teacherId: "mentor_001",
      department: "内科",
      participants: ["student_001"],
      maxParticipants: 15,
      status: "planned",
      description: "针对本月收治的疑难病例进行多学科讨论，提高诊疗思维。",
      materials: ["病例资料", "影像资料", "检验报告"],
      evaluationRequired: true,
      evaluationDeadline: "2024-02-27",
      qrCode: "QR_ACT_003"
    },
    {
      id: "activity_004",
      title: "临床路径管理培训",
      type: "lecture",
      category: "规培1", 
      date: "2024-02-22",
      time: "10:00-11:30",
      location: "多媒体教室",
      teacher: "刘管理员",
      teacherId: "admin_001",
      department: "教学管理科",
      participants: ["student_001", "student_002"],
      maxParticipants: 100,
      status: "planned",
      description: "介绍医院临床路径管理制度，规范化培训要求和考核标准。",
      materials: ["管理制度", "考核标准"],
      evaluationRequired: false,
      evaluationDeadline: null,
      qrCode: "QR_ACT_004"
    }
  ],

  // 活动评价数据
  evaluations: [
    {
      id: "eval_001",
      activityId: "activity_001",
      studentId: "student_001",
      rating: 5,
      feedback: "讲座内容丰富，案例生动，对临床工作很有帮助。",
      reflection: "通过学习，我对心血管疾病的诊疗有了更系统的认识，特别是在鉴别诊断方面有很大提升。",
      submittedAt: "2024-02-16",
      teacherResponse: "很高兴看到你的进步，继续加油！"
    }
  ],

  // 签到记录
  attendanceRecords: [
    {
      id: "attend_001",
      activityId: "activity_001", 
      studentId: "student_001",
      checkInTime: "2024-02-15 13:55:00",
      checkInMethod: "qrcode",
      status: "present"
    },
    {
      id: "attend_002",
      activityId: "activity_002",
      studentId: "student_002", 
      checkInTime: "2024-02-18 08:58:00",
      checkInMethod: "qrcode",
      status: "present"
    }
  ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = activities;
} else {
  window.activitiesData = activities;
}