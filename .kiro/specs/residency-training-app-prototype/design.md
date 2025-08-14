# 住院医师规范化培训智能管理APP高保真原型设计 - 设计文档

## 概述

本设计文档详细描述了住院医师规范化培训智能管理APP的高保真原型设计方案。基于业务模型分析，我们将创建一个多角色、多功能的移动端原型系统，采用现代化的UI设计规范和技术实现方案，为实际开发提供完整的界面参考。

## 架构设计

### 系统架构

```mermaid
graph TB
    subgraph "原型展示层"
        A[index.html - 主展示页面]
        B[设备框架 - iPhone 15 Pro模拟]
        C[界面切换控制]
    end
    
    subgraph "界面层"
        D[登录界面 - login.html]
        E[首页 - home.html]
        F[个人档案 - profile.html]
        G[轮转计划 - rotation.html]
        H[教学活动 - activities.html]
        I[考试中心 - exams.html]
        J[交流记录 - communication.html]
        K[设置页面 - settings.html]
    end
    
    subgraph "样式层"
        L[Tailwind CSS框架]
        M[自定义样式 - styles.css]
        N[FontAwesome图标库]
        O[移动端适配样式]
    end
    
    subgraph "资源层"
        P[真实图片资源]
        Q[模拟数据]
        R[交互脚本]
    end
    
    A --> B
    A --> C
    C --> D
    C --> E
    C --> F
    C --> G
    C --> H
    C --> I
    C --> J
    C --> K
    
    D --> L
    E --> L
    F --> L
    G --> L
    H --> L
    I --> L
    J --> L
    K --> L
    
    L --> M
    L --> N
    L --> O
    
    M --> P
    M --> Q
    M --> R
```

### 用户角色与权限设计

| 角色 | 主要功能 | 界面权限 |
|------|----------|----------|
| 学员 | 档案管理、查看轮转、参与活动、考试、交流 | 全部界面，部分功能只读 |
| 带教老师 | 教学活动管理、学员考核、AI助手 | 教学活动、考核相关界面 |
| 导师 | 学员指导、交流记录审核 | 交流记录、学员档案查看 |
| 科室管理员 | 全面管理、审核、统计 | 所有管理功能界面 |

## 界面设计

### 设计系统

#### 色彩方案
- **主色调**: 医疗蓝 (#2563EB) - 专业、可信赖
- **辅助色**: 成功绿 (#10B981) - 完成状态
- **警告色**: 橙色 (#F59E0B) - 待处理
- **错误色**: 红色 (#EF4444) - 错误状态
- **中性色**: 灰色系 (#6B7280, #9CA3AF, #F3F4F6) - 文本和背景

#### 字体系统
- **主字体**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto
- **字体大小**: 
  - 标题: 24px, 20px, 18px
  - 正文: 16px, 14px
  - 辅助文字: 12px

#### 间距系统
- **基础间距**: 4px的倍数 (4px, 8px, 12px, 16px, 20px, 24px, 32px)
- **组件间距**: 16px
- **页面边距**: 20px

### 核心界面设计

#### 1. 登录界面 (login.html)
**设计要点:**
- 简洁的登录表单
- 角色选择功能
- 品牌标识和slogan
- 忘记密码和帮助入口

**布局结构:**
```
[状态栏]
[Logo + 应用名称]
[角色选择按钮组]
[用户名输入框]
[密码输入框]
[登录按钮]
[忘记密码链接]
[帮助中心链接]
```

#### 2. 首页 (home.html)
**设计要点:**
- 个人信息卡片
- 快捷功能入口
- 重要通知和待办事项
- 数据统计概览

**布局结构:**
```
[状态栏]
[个人信息卡片]
[快捷功能网格]
[通知消息列表]
[数据统计卡片]
[底部导航栏]
```

#### 3. 个人档案 (profile.html)
**设计要点:**
- 个人基本信息展示
- 培训进度可视化
- 档案编辑功能
- 审核状态显示

**布局结构:**
```
[状态栏]
[个人头像和基本信息]
[培训进度条]
[档案信息分组]
[编辑按钮]
[审核状态标签]
[底部导航栏]
```

#### 4. 轮转计划 (rotation.html)
**设计要点:**
- 时间轴展示轮转历史
- 当前轮转状态高亮
- 未来轮转计划预览
- 带教老师信息

**布局结构:**
```
[状态栏]
[当前轮转卡片]
[轮转时间轴]
[轮转详情列表]
[底部导航栏]
```

#### 5. 教学活动 (activities.html)
**设计要点:**
- 活动列表和筛选
- 活动详情和签到
- AI助手入口（带教老师）
- 评价和反思功能

**布局结构:**
```
[状态栏]
[筛选和搜索栏]
[活动卡片列表]
[浮动操作按钮]
[底部导航栏]
```

#### 6. 考试中心 (exams.html)
**设计要点:**
- 考试列表和状态
- 成绩查看
- 考试历史
- 复习资料入口

**布局结构:**
```
[状态栏]
[考试状态概览]
[考试列表]
[成绩统计图表]
[底部导航栏]
```

#### 7. 交流记录 (communication.html)
**设计要点:**
- 交流记录时间轴
- 照片和文字记录
- 审核状态显示
- 新增记录功能

**布局结构:**
```
[状态栏]
[新增记录按钮]
[交流记录时间轴]
[记录详情卡片]
[底部导航栏]
```

#### 8. 设置页面 (settings.html)
**设计要点:**
- 个人设置选项
- 通知设置
- 帮助和反馈
- 退出登录

**布局结构:**
```
[状态栏]
[个人信息简要]
[设置选项列表]
[帮助和反馈]
[退出登录按钮]
[底部导航栏]
```

## 组件和接口

### 核心组件设计

#### 1. 导航组件
```html
<!-- 底部Tab导航 -->
<nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
  <div class="flex justify-around py-2">
    <button class="flex flex-col items-center py-1">
      <i class="fas fa-home text-blue-600"></i>
      <span class="text-xs text-blue-600">首页</span>
    </button>
    <!-- 其他导航项 -->
  </div>
</nav>
```

#### 2. 卡片组件
```html
<!-- 信息卡片 -->
<div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
  <div class="flex items-center justify-between mb-2">
    <h3 class="text-lg font-semibold text-gray-900">卡片标题</h3>
    <span class="text-sm text-gray-500">状态标签</span>
  </div>
  <p class="text-gray-600">卡片内容</p>
</div>
```

#### 3. 状态栏组件
```html
<!-- iOS风格状态栏 -->
<div class="flex justify-between items-center px-6 py-2 bg-black text-white text-sm">
  <span>9:41</span>
  <div class="flex items-center space-x-1">
    <i class="fas fa-signal text-xs"></i>
    <i class="fas fa-wifi text-xs"></i>
    <i class="fas fa-battery-three-quarters text-xs"></i>
  </div>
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
  trainingStatus: "string",
  trainingProgress: "number"
}
```

#### 活动信息模型
```javascript
const activity = {
  id: "string",
  title: "string",
  type: "lecture|practice|seminar",
  date: "string",
  location: "string",
  teacher: "string",
  status: "upcoming|ongoing|completed",
  participants: "array"
}
```

## 错误处理

### 错误状态设计
1. **网络错误**: 显示重试按钮和错误提示
2. **数据为空**: 显示空状态插图和引导文案
3. **权限不足**: 显示权限说明和联系方式
4. **操作失败**: 显示具体错误信息和解决建议

### 加载状态设计
1. **页面加载**: 骨架屏动画
2. **数据加载**: 加载指示器
3. **操作反馈**: 按钮状态变化
4. **图片加载**: 占位符和渐入动画

## 测试策略

### 界面测试
1. **响应式测试**: 不同屏幕尺寸适配
2. **交互测试**: 点击、滑动等操作反馈
3. **兼容性测试**: 不同浏览器显示效果
4. **性能测试**: 页面加载速度和动画流畅度

### 用户体验测试
1. **可用性测试**: 界面操作的直观性
2. **可访问性测试**: 色彩对比度和字体大小
3. **一致性测试**: 设计规范的统一性
4. **真实感测试**: 与真实APP的相似度

### 技术实现测试
1. **代码质量**: HTML语义化和CSS规范性
2. **文件结构**: 组织清晰度和维护性
3. **资源优化**: 图片压缩和加载优化
4. **跨平台兼容**: iOS和Android风格适配