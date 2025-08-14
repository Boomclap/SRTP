// 消息中心数据模拟
const messages = {
  // 消息数据
  messageList: [
    // 教学活动通知
    {
      id: "msg_001",
      recipientId: "student_001",
      type: "teaching_activity",
      category: "教学活动",
      title: "心血管疾病诊疗规范讲座",
      content: "明天下午2点在学术报告厅举行心血管疾病诊疗规范讲座，请准时参加。主讲人：李教授",
      sender: "教学管理科",
      isRead: false,
      isImportant: true,
      createdAt: "2024-02-20 09:30:00",
      relatedId: "activity_001",
      actionRequired: true,
      actionText: "确认参加"
    },
    {
      id: "msg_002", 
      recipientId: "student_001",
      type: "teaching_activity",
      category: "教学活动",
      title: "病例讨论会通知",
      content: "本周五上午9点在心内科会议室进行疑难病例讨论，请提前准备相关资料。",
      sender: "心内科",
      isRead: true,
      isImportant: false,
      createdAt: "2024-02-19 16:45:00",
      relatedId: "activity_002",
      actionRequired: false,
      actionText: null
    },
    
    // 考试通知
    {
      id: "msg_003",
      recipientId: "student_001", 
      type: "exam",
      category: "考试",
      title: "月度综合测试通知",
      content: "2024年2月月度综合测试将于本周六上午9点开始，考试时间120分钟，请提前30分钟到达考场。",
      sender: "考试中心",
      isRead: false,
      isImportant: true,
      createdAt: "2024-02-18 14:20:00",
      relatedId: "exam_001",
      actionRequired: true,
      actionText: "查看详情"
    },
    {
      id: "msg_004",
      recipientId: "student_001",
      type: "exam",
      category: "考试", 
      title: "出科考核成绩公布",
      content: "您的心内科出科考核成绩已公布，理论成绩：85分，实践成绩：88分，综合评定：良好。",
      sender: "心内科",
      isRead: true,
      isImportant: false,
      createdAt: "2024-02-17 11:15:00",
      relatedId: "exam_002",
      actionRequired: false,
      actionText: null
    },
    
    // 审核通知
    {
      id: "msg_005",
      recipientId: "student_001",
      type: "review",
      category: "审核",
      title: "交流记录审核通过",
      content: "您提交的2024-02-10交流记录已通过导师审核，导师评价：学习态度认真，思考问题有深度。",
      sender: "王导师",
      isRead: false,
      isImportant: false,
      createdAt: "2024-02-12 09:15:00",
      relatedId: "comm_001",
      actionRequired: false,
      actionText: null
    },
    {
      id: "msg_006",
      recipientId: "student_001",
      type: "review",
      category: "审核",
      title: "档案材料需要补充",
      content: "您的个人档案中缺少执业医师资格证书扫描件，请尽快补充上传。",
      sender: "教学管理科",
      isRead: true,
      isImportant: true,
      createdAt: "2024-02-15 10:30:00",
      relatedId: "profile_001",
      actionRequired: true,
      actionText: "立即补充"
    },
    
    // 档案通知
    {
      id: "msg_007",
      recipientId: "student_001",
      type: "archive",
      category: "档案",
      title: "培训档案定期更新提醒",
      content: "请及时更新您的培训档案，包括本月的学习心得、参与的教学活动记录等。",
      sender: "系统通知",
      isRead: true,
      isImportant: false,
      createdAt: "2024-02-16 08:00:00",
      relatedId: null,
      actionRequired: true,
      actionText: "去更新"
    },
    
    // 系统通知
    {
      id: "msg_008",
      recipientId: "student_001",
      type: "system",
      category: "系统",
      title: "轮转安排调整通知",
      content: "由于科室安排调整，您的下一轮转科室从神经内科调整为呼吸内科，时间不变。如有疑问请联系教学管理科。",
      sender: "教学管理科",
      isRead: false,
      isImportant: true,
      createdAt: "2024-02-14 15:45:00",
      relatedId: "rotation_001",
      actionRequired: false,
      actionText: null
    },
    {
      id: "msg_009",
      recipientId: "student_001",
      type: "system",
      category: "系统",
      title: "系统维护通知",
      content: "系统将于本周日凌晨2:00-4:00进行维护升级，期间可能无法正常访问，请合理安排使用时间。",
      sender: "技术支持",
      isRead: true,
      isImportant: false,
      createdAt: "2024-02-13 17:20:00",
      relatedId: null,
      actionRequired: false,
      actionText: null
    }
  ],

  // 消息统计
  messageStats: {
    student_001: {
      total: 9,
      unread: 4,
      important: 4,
      byCategory: {
        "教学活动": { total: 2, unread: 1 },
        "考试": { total: 2, unread: 1 },
        "审核": { total: 2, unread: 1 },
        "档案": { total: 1, unread: 0 },
        "系统": { total: 2, unread: 1 }
      }
    }
  },

  // 消息类型配置
  messageTypes: {
    teaching_activity: {
      name: "教学活动",
      icon: "fas fa-chalkboard-teacher",
      color: "blue",
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
      borderColor: "border-blue-200"
    },
    exam: {
      name: "考试",
      icon: "fas fa-clipboard-check", 
      color: "purple",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      borderColor: "border-purple-200"
    },
    review: {
      name: "审核",
      icon: "fas fa-check-circle",
      color: "green", 
      bgColor: "bg-green-100",
      textColor: "text-green-600",
      borderColor: "border-green-200"
    },
    archive: {
      name: "档案",
      icon: "fas fa-folder-open",
      color: "orange",
      bgColor: "bg-orange-100", 
      textColor: "text-orange-600",
      borderColor: "border-orange-200"
    },
    system: {
      name: "系统",
      icon: "fas fa-cog",
      color: "gray",
      bgColor: "bg-gray-100",
      textColor: "text-gray-600", 
      borderColor: "border-gray-200"
    }
  }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = messages;
} else {
  window.messagesData = messages;
}