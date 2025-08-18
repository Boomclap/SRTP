# 住院医师规范化培训多角色APP原型设计 - 设计文档

## 概述

本设计文档详细描述了住院医师规范化培训系统的四个独立移动端APP原型设计方案。基于详细的业务模型分析，我们将创建学员APP、带教老师APP、导师APP、科室管理员APP四个独立的原型系统，每个APP都有专门优化的用户体验和功能模块。

## 架构设计

### 系统架构

```mermaid
graph TB
    subgraph "原型展示层"
        A[index.html - 主展示页面]
        B[设备框架 - iPhone 15 Pro模拟]
        C[APP切换控制]
    end
    
    subgraph "四个独立APP"
        D[学员APP - student-app/]
        E[带教老师APP - teacher-app/]
        F[导师APP - mentor-app/]
        G[科室管理员APP - admin-app/]
    end
    
    subgraph "共享资源层"
        H[shared/styles/ - 通用样式]
        I[shared/components/ - 公共组件]
        J[shared/assets/ - 图片资源]
        K[shared/data/ - 模拟数据]
    end
    
    A --> B
    A --> C
    C --> D
    C --> E
    C --> F
    C --> G
    
    D --> H
    E --> H
    F --> H
    G --> H
    
    H --> I
    H --> J
    H --> K
```

### 功能继承关系

```mermaid
graph LR
    A[带教老师APP] --> B[导师APP]
    B --> C[导师专属功能]
    
    subgraph "带教老师功能"
        A1[档案管理]
        A2[带教学员管理]
        A3[教学活动管理]
        A4[AI教学助手]
    end
    
    subgraph "导师扩展功能"
        C1[交流记录审核]
        C2[轮转安排查看]
        C3[指导学员管理]
        C4[消息中心]
    end
    
    A --> A1
    A --> A2
    A --> A3
    A --> A4
    
    C --> C1
    C --> C2
    C --> C3
    C --> C4
```

## 界面设计

### 设计系统

#### 色彩方案
- **学员APP主色**: 医疗蓝 (#2563EB) - 学习导向，专业可信
- **带教老师APP主色**: 教学绿 (#059669) - 效率导向，成长活力
- **导师APP主色**: 指导紫 (#7C3AED) - 决策导向，权威专业
- **科室管理员APP主色**: 管理橙 (#EA580C) - 管理导向，活跃高效

#### 通用色彩
- **成功色**: #10B981
- **警告色**: #F59E0B
- **错误色**: #EF4444
- **中性色**: #6B7280, #9CA3AF, #F3F4F6

#### 字体系统
- **主字体**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **标题字体大小**: 24px, 20px, 18px
- **正文字体大小**: 16px, 14px
- **辅助文字**: 12px

#### 间距系统
- **基础间距**: 4px的倍数 (4px, 8px, 12px, 16px, 20px, 24px, 32px)
- **组件间距**: 16px
- **页面边距**: 20px
- **安全区域**: 顶部44px，底部34px（iPhone适配）

### 核心界面设计

#### 1. 学员APP界面设计

##### 1.1 首页 (student-app/home.html)
**设计要点:**
- 个人培训进度环形图
- 当前轮转状态卡片
- 待办任务列表
- 快捷功能网格

**布局结构:**
```
[iOS状态栏]
[个人信息 + 培训进度环形图]
[当前轮转状态卡片]
[待办任务列表]
[快捷功能网格 2x2]
[底部Tab导航]
```

##### 1.2 消息中心 (student-app/messages.html)
**设计要点:**
- 消息分类Tab（全部、教学活动、考试、审核、系统）
- 消息列表卡片设计
- 未读消息红点提示
- 消息详情查看

##### 1.3 档案管理 (student-app/profile.html)
**设计要点:**
- 个人基本信息展示和编辑
- 教学成果分类展示（论文、课题、奖项、参会）
- 考试情况统计
- 档案审核状态显示

##### 1.4 轮转安排 (student-app/rotation.html)
**设计要点:**
- 轮转时间轴展示
- 当前轮转高亮显示
- 科室信息和带教老师联系方式
- 轮转完成进度条

##### 1.5 教学活动 (student-app/activities.html)
**设计要点:**
- 筛选器（规1/规2/规3、是否评价、年度月份）
- 活动卡片列表
- 签到二维码扫描
- 教学评价表单（基于活动类型的模板）
  - 小讲课评价模板：讲课内容、表达能力、互动效果、时间控制
  - 教学查房评价模板：病例分析、临床思维、指导效果、专业水平
  - 病例讨论评价模板：讨论引导、知识点讲解、参与度、总结能力
- 学员反思记录表单

##### 1.6 考核 (student-app/exams.html)
**设计要点:**
- 成绩概览卡片（日常、出科、年度）
- 考试列表和状态
- 在线考试入口
- 成绩排名展示

##### 1.7 交流记录 (student-app/communication.html)
**设计要点:**
- 交流记录时间轴
- 照片和文字记录展示
- 审核状态标签
- 新增记录表单

#### 2. 带教老师APP界面设计

##### 2.1 首页 (teacher-app/home.html)
**设计要点:**
- 当前带教学员数量统计
- 今日教学安排
- 待处理任务提醒
- 教学工作量统计

##### 2.2 档案管理 (teacher-app/profile.html)
**设计要点:**
- 个人基本信息和职称
- 教学业绩分类展示
- 教学工作量统计
- 学员评价汇总

##### 2.3 带教学员管理 (teacher-app/students.html)
**设计要点:**
- 当前和历史带教学员列表
- 学员轮转时间信息和轮转次数显示
- 学员档案快速查看
- 成绩录入表单（日常考核、出科考核）
- 基于轮转次数的多次考核录入支持
- 历史成绩查看和成绩修改功能
- 考核统计分析
- 联系方式

##### 2.4 教学活动管理 (teacher-app/activities.html)
**设计要点:**
- 教学任务查看
- 活动信息编辑
- 活动推送功能
- 学员参与情况统计
- 学员教学评价查看（按评价模板分类显示）
- 评价统计分析和反馈汇总

##### 2.5 AI教学助手 (teacher-app/ai-assistant.html)
**设计要点:**
- 三种AI工具入口（小讲课、教学查房、病例讨论）
- AI对话界面
- 教学建议展示
- 历史对话记录

#### 3. 导师APP界面设计

##### 3.1 首页 (mentor-app/home.html)
**设计要点:**
- 继承带教老师首页布局
- 增加导师管理学员统计
- 交流记录待审核提醒
- 导师专属快捷功能

##### 3.2 交流记录 (mentor-app/communication.html)
**设计要点:**
- 所管理学员的交流记录列表
- 审核状态筛选
- 记录详情查看和审核
- 批注反馈功能

##### 3.3 轮转安排 (mentor-app/rotation.html)
**设计要点:**
- 所管理学员的轮转计划总览
- 学员轮转进度跟踪
- 轮转历史查看
- 轮转异常提醒

##### 3.4 指导学员管理 (mentor-app/guidance.html)
**设计要点:**
- 名下所有学员列表
- 学员档案详情查看
- 指导记录管理
- 学员发展轨迹

##### 3.5 消息中心 (mentor-app/messages.html)
**设计要点:**
- 导师专属消息分类
- 审核通知优先显示
- 学员动态提醒
- 教学计划通知

#### 4. 科室管理员APP界面设计

##### 4.1 首页 (admin-app/home.html)
**设计要点:**
- 科室概况仪表板
- 人员统计图表
- 待处理事务统计
- 重要指标监控

##### 4.2 消息中心 (admin-app/messages.html)
**设计要点:**
- 审核类消息优先级显示
- 系统消息分类管理
- 批量处理功能
- 消息处理状态跟踪

##### 4.3 档案管理 (admin-app/archives.html)
**设计要点:**
- 学员和教师档案列表
- 审核状态筛选
- 批量审核功能
- 档案导出工具

##### 4.4 轮转安排 (admin-app/rotation.html)
**设计要点:**
- 轮转计划甘特图
- 智能排班工具
- 带教老师分配
- 计划调整功能

##### 4.5 学员管理 (admin-app/students.html)
**设计要点:**
- 学员状态管理
- 导师分配工具
- 休假退培处理
- 结业情况更新

##### 4.6 教学活动管理 (admin-app/teaching.html)
**设计要点:**
- 月度教学计划制定
- 活动审核管理
- 教学资料审核
- 活动统计分析

##### 4.7 考核 (admin-app/assessment.html)
**设计要点:**
- 考试推送管理
- 成绩统计分析
- 年度考核录入
- 题库考试接收

## 组件和接口

### 核心组件设计

#### 1. 底部导航组件
```html
<!-- 通用底部Tab导航 -->
<nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
  <div class="flex justify-around py-2">
    <button class="flex flex-col items-center py-1 px-2">
      <i class="fas fa-home text-lg mb-1"></i>
      <span class="text-xs">首页</span>
    </button>
    <!-- 其他导航项 -->
  </div>
</nav>
```

#### 2. 状态栏组件
```html
<!-- iOS风格状态栏 -->
<div class="flex justify-between items-center px-6 py-2 bg-black text-white text-sm font-medium">
  <span>9:41</span>
  <div class="flex items-center space-x-1">
    <i class="fas fa-signal text-xs"></i>
    <i class="fas fa-wifi text-xs"></i>
    <i class="fas fa-battery-three-quarters text-xs"></i>
  </div>
</div>
```

#### 3. 卡片组件
```html
<!-- 信息卡片 -->
<div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
  <div class="flex items-center justify-between mb-3">
    <h3 class="text-lg font-semibold text-gray-900">卡片标题</h3>
    <span class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">状态</span>
  </div>
  <p class="text-gray-600 text-sm">卡片内容描述</p>
</div>
```

#### 4. 消息通知组件
```html
<!-- 消息通知卡片 -->
<div class="bg-white rounded-lg border border-gray-200 p-4 mb-3">
  <div class="flex items-start space-x-3">
    <div class="flex-shrink-0">
      <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
        <i class="fas fa-bell text-blue-600 text-sm"></i>
      </div>
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-sm font-medium text-gray-900">通知标题</p>
      <p class="text-sm text-gray-500 mt-1">通知内容</p>
      <p class="text-xs text-gray-400 mt-2">2小时前</p>
    </div>
    <div class="w-2 h-2 bg-red-500 rounded-full"></div>
  </div>
</div>
```

#### 5. 进度条组件
```html
<!-- 进度条 -->
<div class="w-full bg-gray-200 rounded-full h-2">
  <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: 65%"></div>
</div>
```

### 数据模型

#### 用户信息模型
```javascript
const userProfile = {
  id: "string",
  name: "string",
  role: "student|teacher|mentor|admin",
  avatar: "string",
  department: "string",
  phone: "string",
  email: "string"
}
```

#### 学员档案模型
```javascript
const studentProfile = {
  basicInfo: {
    name: "string",
    gender: "string",
    idCard: "string",
    trainingStartDate: "date",
    trainingEndDate: "date",
    department: "string"
  },
  academicAchievements: {
    papers: [],
    projects: [],
    awards: [],
    conferences: []
  },
  examResults: {
    practitionerExam: {},
    graduationExam: {}
  }
}
```

#### 教学活动模型
```javascript
const teachingActivity = {
  id: "string",
  title: "string",
  type: "lecture|practice|discussion",
  date: "string",
  location: "string",
  teacher: "string",
  participants: [],
  status: "planned|ongoing|completed"
}
```

#### 学员考核模型
```javascript
const studentAssessment = {
  studentId: "string",
  teacherId: "string",
  rotationId: "string",
  rotationPeriod: "string",
  dailyScores: [
    {
      date: "string",
      score: "number",
      comments: "string"
    }
  ],
  departmentExitScore: {
    score: "number",
    date: "string",
    comments: "string"
  },
  canEdit: "boolean",
  submissionStatus: "draft|submitted|approved"
}
```

#### 教学活动评价模型
```javascript
const teachingEvaluation = {
  activityId: "string",
  studentId: "string",
  teacherId: "string",
  activityType: "lecture|ward_round|case_discussion",
  evaluationTemplate: {
    lecture: {
      content: "number", // 讲课内容 1-5分
      expression: "number", // 表达能力 1-5分
      interaction: "number", // 互动效果 1-5分
      timeControl: "number" // 时间控制 1-5分
    },
    ward_round: {
      caseAnalysis: "number", // 病例分析 1-5分
      clinicalThinking: "number", // 临床思维 1-5分
      guidance: "number", // 指导效果 1-5分
      expertise: "number" // 专业水平 1-5分
    },
    case_discussion: {
      facilitation: "number", // 讨论引导 1-5分
      knowledge: "number", // 知识点讲解 1-5分
      participation: "number", // 参与度 1-5分
      summary: "number" // 总结能力 1-5分
    }
  },
  overallRating: "number", // 总体评分 1-5分
  comments: "string", // 评价意见
  reflection: "string", // 学员反思
  submissionDate: "date",
  status: "draft|submitted|reviewed"
}
```

## 错误处理

### 错误状态设计
1. **网络错误**: 显示重试按钮和友好提示
2. **数据为空**: 显示空状态插图和引导操作
3. **权限不足**: 显示权限说明和联系方式
4. **操作失败**: 显示具体错误信息和解决建议

### 加载状态设计
1. **页面加载**: 骨架屏动画效果
2. **数据加载**: 加载指示器和进度提示
3. **操作反馈**: 按钮状态变化和成功提示
4. **图片加载**: 占位符和渐入动画

## 测试策略

### 界面测试
1. **响应式测试**: iPhone 15 Pro尺寸适配
2. **交互测试**: 触摸操作和手势支持
3. **兼容性测试**: Safari和Chrome浏览器
4. **性能测试**: 页面加载速度和动画流畅度

### 用户体验测试
1. **可用性测试**: 操作流程的直观性
2. **一致性测试**: 四个APP间的设计统一性
3. **差异化测试**: 角色特定功能的区分度
4. **真实感测试**: 与真实移动APP的相似度

### 功能继承测试
1. **继承完整性**: 导师APP是否包含带教老师所有功能
2. **功能扩展**: 导师专属功能是否正确实现
3. **数据一致性**: 共享功能的数据展示一致性
4. **权限控制**: 不同角色的功能访问权限