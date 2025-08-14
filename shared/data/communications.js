// 交流记录数据模拟
const communications = {
  // 交流记录
  communicationRecords: [
    {
      id: "comm_001",
      studentId: "student_001",
      studentName: "张小明",
      mentorId: "mentor_001",
      mentorName: "王导师",
      date: "2024-02-10",
      type: "学习交流",
      location: "心内科办公室",
      duration: 60,
      content: "讨论了心律失常的诊断要点和治疗原则，导师详细讲解了房颤的抗凝治疗策略。",
      photos: [
        "/assets/communications/comm_001_1.jpg",
        "/assets/communications/comm_001_2.jpg"
      ],
      reflection: "通过与导师的交流，我对心律失常有了更深入的理解，特别是在抗凝治疗的适应症判断方面。今后需要多关注相关指南的更新。",
      status: "approved",
      submittedAt: "2024-02-10 18:30:00",
      reviewedAt: "2024-02-12 09:15:00",
      mentorFeedback: "学习态度认真，思考问题有深度。建议多结合临床病例进行学习。",
      tags: ["心律失常", "抗凝治疗", "临床指南"]
    },
    {
      id: "comm_002",
      studentId: "student_001", 
      studentName: "张小明",
      mentorId: "mentor_001",
      mentorName: "王导师",
      date: "2024-02-15",
      type: "病例讨论",
      location: "病房",
      duration: 45,
      content: "针对一例急性心肌梗死患者进行床旁讨论，分析了患者的病情变化和治疗方案调整。",
      photos: [
        "/assets/communications/comm_002_1.jpg"
      ],
      reflection: "通过实际病例的学习，我对急性心肌梗死的诊疗流程有了更清晰的认识。导师强调了时间窗的重要性。",
      status: "pending",
      submittedAt: "2024-02-15 20:00:00",
      reviewedAt: null,
      mentorFeedback: null,
      tags: ["急性心肌梗死", "床旁教学", "诊疗流程"]
    },
    {
      id: "comm_003",
      studentId: "student_002",
      studentName: "李小红", 
      mentorId: "mentor_002",
      mentorName: "赵导师",
      date: "2024-02-08",
      type: "技能指导",
      location: "手术室",
      duration: 120,
      content: "在导师指导下观摩了腹腔镜胆囊切除术，学习了腹腔镜的基本操作技巧和手术要点。",
      photos: [
        "/assets/communications/comm_003_1.jpg",
        "/assets/communications/comm_003_2.jpg",
        "/assets/communications/comm_003_3.jpg"
      ],
      reflection: "第一次近距离观察腹腔镜手术，对微创外科有了新的认识。导师的操作非常熟练，我需要加强基本功训练。",
      status: "approved",
      submittedAt: "2024-02-08 16:45:00", 
      reviewedAt: "2024-02-09 08:30:00",
      mentorFeedback: "观察仔细，提问积极。建议多练习腹腔镜模拟器，提高手眼协调能力。",
      tags: ["腹腔镜", "微创外科", "手术观摩"]
    },
    {
      id: "comm_004",
      studentId: "student_002",
      studentName: "李小红",
      mentorId: "mentor_002", 
      mentorName: "赵导师",
      date: "2024-02-12",
      type: "学术讨论",
      location: "图书馆",
      duration: 90,
      content: "讨论了外科感染的预防和处理，导师推荐了几篇重要的文献，并指导我如何进行文献检索。",
      photos: [],
      reflection: "学会了如何使用数据库检索文献，导师推荐的文献很有价值。计划本周内完成阅读并做读书笔记。",
      status: "rejected",
      submittedAt: "2024-02-12 21:15:00",
      reviewedAt: "2024-02-14 10:20:00",
      mentorFeedback: "记录过于简单，缺少具体的学习内容和思考过程。请重新整理后再次提交。",
      tags: ["外科感染", "文献检索", "学术讨论"]
    }
  ],

  // 消息通知
  notifications: [
    {
      id: "notif_001",
      recipientId: "student_001",
      recipientType: "student",
      type: "communication_approved",
      title: "交流记录审核通过",
      message: "您提交的2024-02-10交流记录已通过导师审核",
      relatedId: "comm_001",
      isRead: true,
      createdAt: "2024-02-12 09:15:00"
    },
    {
      id: "notif_002",
      recipientId: "mentor_001", 
      recipientType: "mentor",
      type: "communication_pending",
      title: "待审核交流记录",
      message: "张小明提交了新的交流记录，请及时审核",
      relatedId: "comm_002",
      isRead: false,
      createdAt: "2024-02-15 20:00:00"
    },
    {
      id: "notif_003",
      recipientId: "student_002",
      recipientType: "student", 
      type: "communication_rejected",
      title: "交流记录需要修改",
      message: "您提交的2024-02-12交流记录需要修改，请查看导师反馈",
      relatedId: "comm_004",
      isRead: false,
      createdAt: "2024-02-14 10:20:00"
    }
  ],

  // 交流统计
  communicationStats: {
    student_001: {
      totalRecords: 2,
      approvedRecords: 1,
      pendingRecords: 1,
      rejectedRecords: 0,
      totalHours: 105,
      averageRating: 4.5
    },
    student_002: {
      totalRecords: 2,
      approvedRecords: 1, 
      pendingRecords: 0,
      rejectedRecords: 1,
      totalHours: 210,
      averageRating: 4.0
    },
    mentor_001: {
      totalStudents: 1,
      pendingReviews: 1,
      totalReviewed: 1,
      averageResponseTime: 2.5
    },
    mentor_002: {
      totalStudents: 1,
      pendingReviews: 0,
      totalReviewed: 2, 
      averageResponseTime: 1.2
    }
  }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = communications;
} else {
  window.communicationsData = communications;
}