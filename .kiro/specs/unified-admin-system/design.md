# 住院医师规范化培训统一后台管理系统 - 设计文档

## 概述

统一后台管理系统是一个基于Web的桌面端管理平台，整合了科室管理员、导师、带教老师三个角色的所有功能。系统采用现代化的Web界面设计，提供比移动端更高效的操作体验，支持批量操作、数据分析、高级筛选等桌面端特有功能。

## 架构设计

### 系统架构

```mermaid
graph TB
    subgraph "前端架构"
        A[统一登录页面]
        B[主框架布局]
        C[角色权限控制]
        D[路由管理]
    end
    
    subgraph "功能模块"
        E[科室管理员模块]
        F[导师模块] 
        G[带教老师模块]
        H[共享组件模块]
    end
    
    subgraph "数据层"
        I[用户管理]
        J[档案管理]
        K[轮转管理]
        L[教学活动管理]
        M[考核管理]
        N[消息通知]
    end
    
    subgraph "基础设施"
        O[权限验证]
        P[数据同步]
        Q[文件上传下载]
        R[报表生成]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    D --> F
    D --> G
    
    E --> H
    F --> H
    G --> H
    
    H --> I
    H --> J
    H --> K
    H --> L
    H --> M
    H --> N
    
    I --> O
    J --> P
    K --> Q
    L --> R
```

### 技术架构

```mermaid
graph LR
    subgraph "前端技术栈"
        A[HTML5]
        B[CSS3/Tailwind CSS]
        C[JavaScript ES6+]
        D[Chart.js/数据可视化]
    end
    
    subgraph "UI组件库"
        E[自定义组件系统]
        F[表格组件]
        G[表单组件]
        H[图表组件]
    end
    
    subgraph "工具库"
        I[日期处理 - Day.js]
        J[文件处理 - FileSaver.js]
        K[Excel处理 - SheetJS]
        L[PDF生成 - jsPDF]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    
    E --> I
    F --> J
    G --> K
    H --> L
```

## 界面设计

### 设计系统

#### 整体布局
- **布局模式**: 经典后台管理布局（左侧导航 + 顶部导航 + 主内容区）
- **响应式设计**: 支持1920px、1440px、1024px等主流桌面分辨率
- **主题色彩**: 医疗蓝主题 (#2563EB)，角色辅助色区分

#### 色彩系统
```css
:root {
  /* 主色调 */
  --primary-blue: #2563EB;
  --primary-blue-light: #3B82F6;
  --primary-blue-dark: #1D4ED8;
  
  /* 角色辅助色 */
  --admin-orange: #EA580C;
  --mentor-purple: #7C3AED;
  --teacher-green: #059669;
  
  /* 功能色彩 */
  --success: #10B981;
  --warning: #F59E0B;
  --error: #EF4444;
  --info: #06B6D4;
  
  /* 中性色 */
  --gray-50: #F9FAFB;
  --gray-100: #F3F4F6;
  --gray-200: #E5E7EB;
  --gray-300: #D1D5DB;
  --gray-400: #9CA3AF;
  --gray-500: #6B7280;
  --gray-600: #4B5563;
  --gray-700: #374151;
  --gray-800: #1F2937;
  --gray-900: #111827;
}
```

#### 字体系统
- **主字体**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **标题字体**: 32px, 28px, 24px, 20px, 18px
- **正文字体**: 16px, 14px
- **辅助文字**: 12px, 10px

#### 间距系统
- **基础间距**: 4px的倍数 (4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px)
- **组件间距**: 16px, 24px
- **页面边距**: 24px, 32px
- **内容区域**: 最大宽度1200px，居中布局

### 核心界面设计

#### 1. 统一登录界面

**设计要点:**
- 居中卡片式登录表单
- 医疗主题背景设计
- 角色选择功能
- 记住登录状态

**布局结构:**
```
[医疗主题背景]
  [登录卡片]
    [系统Logo + 标题]
    [用户名输入框]
    [密码输入框]
    [角色选择下拉框]
    [记住我 + 忘记密码]
    [登录按钮]
    [系统版本信息]
```

#### 2. 主框架布局

**设计要点:**
- 左侧可折叠导航菜单
- 顶部用户信息和快捷操作
- 面包屑导航
- 主内容区域

**布局结构:**
```
[顶部导航栏]
  [系统Logo] [面包屑导航] [用户信息 + 通知 + 设置]
[主体区域]
  [左侧导航菜单] [主内容区域]
    [可折叠菜单项]   [页面标题]
    [角色切换]       [工具栏]
    [快捷功能]       [内容区域]
                    [分页/操作区]
```

#### 3. 科室管理员功能界面

##### 3.1 管理员仪表板
**设计要点:**
- 关键指标卡片展示
- 数据可视化图表
- 待处理事务提醒
- 快捷操作入口

**组件布局:**
```
[页面标题 + 刷新按钮]
[关键指标卡片行]
  [总学员数] [在培人数] [待审核档案] [本月考试]
[图表区域]
  [培训进度统计图] [部门分布饼图]
[待处理事务列表]
[快捷操作网格]
```

##### 3.2 档案管理界面
**设计要点:**
- 学员/教师档案分类Tab
- 高级筛选和搜索
- 批量操作功能
- 档案详情查看和审核

**功能组件:**
```
[Tab切换: 学员档案 | 教师档案]
[筛选工具栏]
  [状态筛选] [部门筛选] [时间范围] [关键词搜索] [高级筛选]
[操作工具栏]
  [批量审核] [批量导出] [新建档案] [导入数据]
[数据表格]
  [复选框] [姓名] [部门] [状态] [提交时间] [操作]
[分页组件]
```

##### 3.3 轮转安排界面
**设计要点:**
- 甘特图可视化轮转计划
- 拖拽式计划调整
- 自动排班算法
- 冲突检测和提醒

**界面组件:**
```
[工具栏]
  [时间范围选择] [部门筛选] [自动排班] [手动调整] [导出计划]
[甘特图区域]
  [学员列表] [时间轴] [轮转计划条]
[详情面板]
  [选中轮转的详细信息]
  [带教老师分配]
  [冲突提醒]
```

##### 3.4 学员管理界面
**设计要点:**
- 学员状态管理
- 导师分配工具
- 批量状态更新
- 学员档案快速查看

##### 3.5 教学活动管理界面
**设计要点:**
- 月度教学计划制定
- 活动模板管理
- 批量推送功能
- 参与情况统计

##### 3.6 考核管理界面
**设计要点:**
- 考试计划管理
- 成绩统计分析
- 题库接口管理
- 报表生成功能

#### 4. 导师功能界面

##### 4.1 导师工作台
**设计要点:**
- 继承带教老师功能
- 指导学员概览
- 交流记录待审核
- 导师专属统计

##### 4.2 指导学员管理
**设计要点:**
- 学员列表和详情
- 轮转进度跟踪
- 学习轨迹分析
- 指导记录管理

##### 4.3 交流记录审核
**设计要点:**
- 记录列表和筛选
- 批量审核功能
- 审核意见录入
- 审核历史查看

#### 5. 带教老师功能界面

##### 5.1 带教工作台
**设计要点:**
- 当前带教学员
- 教学任务安排
- 成绩录入快捷入口
- 教学统计分析

##### 5.2 学员考核管理
**设计要点:**
- 成绩录入表单
- 历史成绩查看
- 成绩统计分析
- 考核标准参考

##### 5.3 教学活动管理
**设计要点:**
- 活动计划查看
- 活动信息录入
- 学员参与管理
- 教学资料上传

## 组件和接口

### 核心组件设计

#### 1. 数据表格组件 (DataTable)
```javascript
class DataTable {
  constructor(options) {
    this.columns = options.columns;
    this.data = options.data;
    this.pagination = options.pagination;
    this.selection = options.selection;
    this.filters = options.filters;
    this.actions = options.actions;
  }
  
  // 核心方法
  render() { /* 渲染表格 */ }
  sort(column, direction) { /* 排序 */ }
  filter(filters) { /* 筛选 */ }
  select(rows) { /* 选择行 */ }
  export(format) { /* 导出数据 */ }
}
```

#### 2. 表单组件 (FormBuilder)
```javascript
class FormBuilder {
  constructor(schema) {
    this.schema = schema;
    this.validators = {};
    this.data = {};
  }
  
  // 核心方法
  render() { /* 渲染表单 */ }
  validate() { /* 验证表单 */ }
  submit() { /* 提交表单 */ }
  reset() { /* 重置表单 */ }
  autosave() { /* 自动保存 */ }
}
```

#### 3. 图表组件 (ChartWidget)
```javascript
class ChartWidget {
  constructor(type, data, options) {
    this.type = type; // line, bar, pie, doughnut
    this.data = data;
    this.options = options;
    this.chart = null;
  }
  
  // 核心方法
  render(container) { /* 渲染图表 */ }
  update(newData) { /* 更新数据 */ }
  export(format) { /* 导出图表 */ }
  destroy() { /* 销毁图表 */ }
}
```

#### 4. 文件上传组件 (FileUploader)
```javascript
class FileUploader {
  constructor(options) {
    this.accept = options.accept;
    this.multiple = options.multiple;
    this.maxSize = options.maxSize;
    this.onUpload = options.onUpload;
  }
  
  // 核心方法
  selectFiles() { /* 选择文件 */ }
  validateFiles(files) { /* 验证文件 */ }
  uploadFiles(files) { /* 上传文件 */ }
  showProgress(progress) { /* 显示进度 */ }
}
```

#### 5. 通知组件 (NotificationCenter)
```javascript
class NotificationCenter {
  constructor() {
    this.notifications = [];
    this.container = null;
  }
  
  // 核心方法
  show(message, type, duration) { /* 显示通知 */ }
  hide(id) { /* 隐藏通知 */ }
  clear() { /* 清空通知 */ }
  markAsRead(id) { /* 标记已读 */ }
}
```

### 数据模型

#### 用户权限模型
```javascript
const UserPermission = {
  userId: "string",
  roles: ["admin", "mentor", "teacher"],
  permissions: {
    archives: {
      view: boolean,
      edit: boolean,
      approve: boolean,
      export: boolean
    },
    rotation: {
      view: boolean,
      edit: boolean,
      create: boolean,
      delete: boolean
    },
    students: {
      view: boolean,
      edit: boolean,
      assign: boolean,
      manage: boolean
    },
    teaching: {
      view: boolean,
      edit: boolean,
      create: boolean,
      approve: boolean
    },
    assessment: {
      view: boolean,
      input: boolean,
      analyze: boolean,
      export: boolean
    }
  }
}
```

#### 档案管理模型
```javascript
const ArchiveModel = {
  id: "string",
  type: "student|teacher",
  userId: "string",
  status: "draft|submitted|approved|rejected",
  data: {
    basicInfo: {},
    achievements: {},
    examResults: {}
  },
  workflow: {
    submittedAt: "datetime",
    reviewedAt: "datetime",
    reviewedBy: "string",
    comments: "string"
  },
  version: "number",
  history: []
}
```

#### 轮转计划模型
```javascript
const RotationPlan = {
  id: "string",
  studentId: "string",
  academicYear: "string",
  rotations: [
    {
      department: "string",
      startDate: "date",
      endDate: "date",
      teacherId: "string",
      status: "planned|ongoing|completed",
      evaluation: {}
    }
  ],
  conflicts: [],
  approvedBy: "string",
  approvedAt: "datetime"
}
```

#### 教学活动模型
```javascript
const TeachingActivity = {
  id: "string",
  title: "string",
  type: "lecture|practice|discussion|examination",
  department: "string",
  teacherId: "string",
  scheduledDate: "datetime",
  duration: "number",
  location: "string",
  participants: [],
  materials: [],
  status: "planned|ongoing|completed|cancelled",
  feedback: [],
  createdBy: "string",
  approvedBy: "string"
}
```

### API接口设计

#### 认证接口
```javascript
// 登录
POST /api/auth/login
{
  username: "string",
  password: "string",
  role: "admin|mentor|teacher"
}

// 角色切换
POST /api/auth/switch-role
{
  targetRole: "string"
}

// 权限检查
GET /api/auth/permissions
```

#### 档案管理接口
```javascript
// 获取档案列表
GET /api/archives?type=student&status=submitted&page=1&limit=20

// 批量审核档案
POST /api/archives/batch-approve
{
  archiveIds: ["string"],
  action: "approve|reject",
  comments: "string"
}

// 导出档案
POST /api/archives/export
{
  archiveIds: ["string"],
  format: "excel|pdf"
}
```

#### 轮转管理接口
```javascript
// 获取轮转计划
GET /api/rotations?year=2024&department=内科

// 自动排班
POST /api/rotations/auto-schedule
{
  academicYear: "string",
  constraints: {}
}

// 冲突检测
POST /api/rotations/check-conflicts
{
  rotationPlan: {}
}
```

## 错误处理

### 错误分类和处理策略

#### 1. 网络错误
- **连接超时**: 显示重试按钮，支持自动重试
- **服务器错误**: 显示友好错误信息，提供联系方式
- **权限错误**: 跳转到登录页面或显示权限不足提示

#### 2. 数据验证错误
- **表单验证**: 实时显示字段级错误信息
- **业务规则**: 显示具体的业务规则说明
- **数据冲突**: 提供冲突解决方案

#### 3. 操作错误
- **批量操作**: 显示成功/失败统计，支持重试失败项
- **文件上传**: 显示上传进度和错误详情
- **数据导出**: 提供下载链接或错误说明

### 错误处理组件

#### 全局错误处理器
```javascript
class ErrorHandler {
  static handle(error) {
    switch(error.type) {
      case 'network':
        return this.handleNetworkError(error);
      case 'validation':
        return this.handleValidationError(error);
      case 'permission':
        return this.handlePermissionError(error);
      default:
        return this.handleGenericError(error);
    }
  }
  
  static showErrorModal(title, message, actions) {
    // 显示错误模态框
  }
  
  static showErrorToast(message, duration = 5000) {
    // 显示错误提示
  }
}
```

## 测试策略

### 功能测试

#### 1. 用户认证测试
- 登录功能测试（正确/错误凭据）
- 角色切换功能测试
- 权限控制测试
- 会话管理测试

#### 2. 数据管理测试
- CRUD操作测试
- 批量操作测试
- 数据导入导出测试
- 数据验证测试

#### 3. 界面交互测试
- 表格排序筛选测试
- 表单提交验证测试
- 文件上传下载测试
- 图表交互测试

### 性能测试

#### 1. 页面加载性能
- 首屏加载时间 < 3秒
- 页面切换响应时间 < 1秒
- 大数据量表格渲染性能
- 图表渲染性能

#### 2. 数据处理性能
- 批量操作响应时间
- 文件上传下载速度
- 数据导出生成时间
- 实时数据更新性能

### 兼容性测试

#### 1. 浏览器兼容性
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

#### 2. 分辨率适配
- 1920x1080 (主要)
- 1440x900 (常用)
- 1024x768 (最小支持)

### 安全测试

#### 1. 权限控制测试
- 角色权限边界测试
- 数据访问权限测试
- 操作权限验证测试

#### 2. 数据安全测试
- 输入数据验证测试
- SQL注入防护测试
- XSS攻击防护测试
- 文件上传安全测试

## 部署和维护

### 部署架构

#### 1. 静态资源部署
- HTML/CSS/JS文件部署到CDN
- 图片资源优化和压缩
- 文件版本控制和缓存策略

#### 2. 配置管理
- 环境配置分离（开发/测试/生产）
- API接口地址配置
- 功能开关配置

### 监控和维护

#### 1. 性能监控
- 页面加载时间监控
- API响应时间监控
- 错误率监控
- 用户行为分析

#### 2. 日志管理
- 用户操作日志
- 系统错误日志
- 性能指标日志
- 安全审计日志

#### 3. 更新维护
- 版本发布流程
- 数据库迁移策略
- 向后兼容性保证
- 用户培训和文档更新