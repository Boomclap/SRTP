// 用户数据模拟
const users = {
  // 学员数据
  students: [
    {
      id: "student_001",
      name: "张小明",
      gender: "男",
      avatar: "/assets/avatars/student1.jpg",
      department: "内科",
      phone: "138****1234",
      email: "zhangxm@hospital.com",
      trainingStartDate: "2023-09-01",
      trainingEndDate: "2026-08-31",
      currentRotation: {
        department: "心内科",
        teacher: "李教授",
        startDate: "2024-01-01",
        endDate: "2024-03-31",
        progress: 65
      },
      mentor: "王导师",
      trainingProgress: {
        completed: 8,
        total: 24,
        percentage: 33
      },
      examResults: {
        practitionerExam: { passed: true, score: 85, date: "2024-06-15" },
        graduationExam: { passed: false, score: null, date: null }
      }
    },
    {
      id: "student_002", 
      name: "李小红",
      gender: "女",
      avatar: "/assets/avatars/student2.jpg",
      department: "外科",
      phone: "139****5678",
      email: "lixh@hospital.com",
      trainingStartDate: "2023-09-01",
      trainingEndDate: "2026-08-31",
      currentRotation: {
        department: "普外科",
        teacher: "陈医生",
        startDate: "2024-02-01", 
        endDate: "2024-04-30",
        progress: 45
      },
      mentor: "赵导师",
      trainingProgress: {
        completed: 6,
        total: 24,
        percentage: 25
      },
      examResults: {
        practitionerExam: { passed: false, score: null, date: null },
        graduationExam: { passed: false, score: null, date: null }
      }
    }
  ],

  // 带教老师数据
  teachers: [
    {
      id: "teacher_001",
      name: "李教授",
      gender: "男",
      avatar: "/assets/avatars/teacher1.jpg",
      department: "心内科",
      title: "主任医师",
      phone: "136****9876",
      email: "liprof@hospital.com",
      currentStudents: ["student_001"],
      teachingLoad: {
        currentMonth: 45,
        total: 180,
        percentage: 25
      },
      achievements: {
        papers: 15,
        projects: 3,
        awards: 5,
        courses: 8
      }
    },
    {
      id: "teacher_002",
      name: "陈医生", 
      gender: "女",
      avatar: "/assets/avatars/teacher2.jpg",
      department: "普外科",
      title: "副主任医师",
      phone: "137****5432",
      email: "chendr@hospital.com",
      currentStudents: ["student_002"],
      teachingLoad: {
        currentMonth: 38,
        total: 160,
        percentage: 24
      },
      achievements: {
        papers: 8,
        projects: 2,
        awards: 3,
        courses: 6
      }
    }
  ],

  // 导师数据
  mentors: [
    {
      id: "mentor_001",
      name: "王导师",
      gender: "男", 
      avatar: "/assets/avatars/mentor1.jpg",
      department: "内科",
      title: "主任医师/教授",
      phone: "135****1111",
      email: "wangmentor@hospital.com",
      managedStudents: ["student_001"],
      pendingReviews: 3,
      totalGuidance: 12
    },
    {
      id: "mentor_002",
      name: "赵导师",
      gender: "女",
      avatar: "/assets/avatars/mentor2.jpg", 
      department: "外科",
      title: "主任医师/教授",
      phone: "134****2222",
      email: "zhaomentor@hospital.com",
      managedStudents: ["student_002"],
      pendingReviews: 1,
      totalGuidance: 8
    }
  ],

  // 管理员数据
  admins: [
    {
      id: "admin_001",
      name: "刘管理员",
      gender: "男",
      avatar: "/assets/avatars/admin1.jpg",
      department: "教学管理科",
      title: "科室主任",
      phone: "133****8888",
      email: "liuadmin@hospital.com",
      managedDepartments: ["内科", "外科", "儿科"],
      pendingTasks: {
        archiveReviews: 5,
        rotationPlans: 2,
        examManagement: 3
      }
    }
  ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = users;
} else {
  window.usersData = users;
}