// 轮转安排数据模拟
const rotations = {
  // 轮转计划
  rotationPlans: [
    {
      id: "rotation_plan_001",
      studentId: "student_001",
      studentName: "张小明",
      mentorId: "mentor_001",
      mentorName: "王导师",
      startDate: "2023-09-01",
      endDate: "2026-08-31",
      totalMonths: 36,
      completedMonths: 8,
      rotations: [
        {
          id: "rot_001",
          department: "内科",
          subDepartment: "心内科",
          teacherId: "teacher_001",
          teacherName: "李教授",
          startDate: "2023-09-01",
          endDate: "2023-11-30",
          duration: 3,
          status: "completed",
          evaluation: {
            score: 85,
            feedback: "学习态度认真，临床技能进步明显"
          }
        },
        {
          id: "rot_002", 
          department: "内科",
          subDepartment: "消化内科",
          teacherId: "teacher_003",
          teacherName: "赵医生",
          startDate: "2023-12-01",
          endDate: "2024-02-29",
          duration: 3,
          status: "completed",
          evaluation: {
            score: 78,
            feedback: "基础扎实，需加强实践操作"
          }
        },
        {
          id: "rot_003",
          department: "内科", 
          subDepartment: "心内科",
          teacherId: "teacher_001",
          teacherName: "李教授",
          startDate: "2024-01-01",
          endDate: "2024-03-31",
          duration: 3,
          status: "current",
          evaluation: null
        },
        {
          id: "rot_004",
          department: "外科",
          subDepartment: "普外科", 
          teacherId: "teacher_002",
          teacherName: "陈医生",
          startDate: "2024-04-01",
          endDate: "2024-06-30",
          duration: 3,
          status: "planned",
          evaluation: null
        },
        {
          id: "rot_005",
          department: "儿科",
          subDepartment: "儿内科",
          teacherId: "teacher_004",
          teacherName: "孙医生", 
          startDate: "2024-07-01",
          endDate: "2024-09-30",
          duration: 3,
          status: "planned",
          evaluation: null
        }
      ]
    },
    {
      id: "rotation_plan_002",
      studentId: "student_002",
      studentName: "李小红",
      mentorId: "mentor_002", 
      mentorName: "赵导师",
      startDate: "2023-09-01",
      endDate: "2026-08-31",
      totalMonths: 36,
      completedMonths: 5,
      rotations: [
        {
          id: "rot_006",
          department: "外科",
          subDepartment: "普外科",
          teacherId: "teacher_002",
          teacherName: "陈医生",
          startDate: "2023-09-01", 
          endDate: "2023-11-30",
          duration: 3,
          status: "completed",
          evaluation: {
            score: 72,
            feedback: "操作技能有待提高，理论基础良好"
          }
        },
        {
          id: "rot_007",
          department: "外科",
          subDepartment: "骨外科",
          teacherId: "teacher_005",
          teacherName: "周医生",
          startDate: "2023-12-01",
          endDate: "2024-02-29", 
          duration: 3,
          status: "completed",
          evaluation: {
            score: 80,
            feedback: "进步明显，继续努力"
          }
        },
        {
          id: "rot_008",
          department: "外科",
          subDepartment: "普外科",
          teacherId: "teacher_002", 
          teacherName: "陈医生",
          startDate: "2024-02-01",
          endDate: "2024-04-30",
          duration: 3,
          status: "current",
          evaluation: null
        }
      ]
    }
  ],

  // 科室信息
  departments: [
    {
      id: "dept_001",
      name: "内科",
      subDepartments: [
        {
          id: "subdept_001",
          name: "心内科",
          head: "李教授",
          teachers: ["teacher_001"],
          capacity: 5,
          currentStudents: 2
        },
        {
          id: "subdept_002", 
          name: "消化内科",
          head: "赵医生",
          teachers: ["teacher_003"],
          capacity: 4,
          currentStudents: 1
        }
      ]
    },
    {
      id: "dept_002",
      name: "外科",
      subDepartments: [
        {
          id: "subdept_003",
          name: "普外科", 
          head: "陈医生",
          teachers: ["teacher_002"],
          capacity: 6,
          currentStudents: 3
        },
        {
          id: "subdept_004",
          name: "骨外科",
          head: "周医生",
          teachers: ["teacher_005"],
          capacity: 4,
          currentStudents: 2
        }
      ]
    },
    {
      id: "dept_003",
      name: "儿科",
      subDepartments: [
        {
          id: "subdept_005",
          name: "儿内科",
          head: "孙医生",
          teachers: ["teacher_004"],
          capacity: 3,
          currentStudents: 1
        }
      ]
    }
  ],

  // 轮转异常记录
  rotationIssues: [
    {
      id: "issue_001",
      studentId: "student_002",
      rotationId: "rot_008",
      type: "延期",
      reason: "个人健康原因",
      originalEndDate: "2024-04-30",
      newEndDate: "2024-05-15",
      status: "approved",
      approvedBy: "admin_001",
      approvedAt: "2024-04-10"
    }
  ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = rotations;
} else {
  window.rotationsData = rotations;
}