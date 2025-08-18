/**
 * 路由管理模块
 * 处理页面导航、路由匹配、页面加载等功能
 */

class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.defaultRoute = 'dashboard';
        
        // 角色菜单配置
        this.menuConfigs = {
            admin: [
                {
                    section: '概览',
                    items: [
                        { key: 'dashboard', label: '管理员仪表板', icon: 'fas fa-tachometer-alt' }
                    ]
                },
                {
                    section: '档案管理',
                    items: [
                        { key: 'archives-student', label: '学员档案', icon: 'fas fa-user-graduate' },
                        { key: 'archives-teacher', label: '教师档案', icon: 'fas fa-chalkboard-teacher' }
                    ]
                },
                {
                    section: '培训管理',
                    items: [
                        { key: 'rotation', label: '轮转安排', icon: 'fas fa-calendar-alt' },
                        { key: 'students', label: '学员管理', icon: 'fas fa-users' },
                        { key: 'teaching', label: '教学活动', icon: 'fas fa-book-open' },
                        { key: 'assessment', label: '考核管理', icon: 'fas fa-clipboard-check' }
                    ]
                },
                {
                    section: '系统管理',
                    items: [
                        { key: 'messages', label: '消息通知', icon: 'fas fa-bell', badge: 5 },
                        { key: 'reports', label: '统计报表', icon: 'fas fa-chart-bar' },
                        { key: 'settings', label: '系统设置', icon: 'fas fa-cog' }
                    ]
                }
            ],
            mentor: [
                {
                    section: '概览',
                    items: [
                        { key: 'dashboard', label: '导师工作台', icon: 'fas fa-tachometer-alt' }
                    ]
                },
                {
                    section: '学员指导',
                    items: [
                        { key: 'guided-students', label: '指导学员', icon: 'fas fa-user-graduate' },
                        { key: 'communication-review', label: '交流记录审核', icon: 'fas fa-comments', badge: 3 },
                        { key: 'rotation-supervision', label: '轮转监督', icon: 'fas fa-calendar-check' }
                    ]
                },
                {
                    section: '带教功能',
                    items: [
                        { key: 'teaching-students', label: '带教学员', icon: 'fas fa-users' },
                        { key: 'teaching-activities', label: '教学活动', icon: 'fas fa-book-open' },
                        { key: 'assessment', label: '考核评价', icon: 'fas fa-clipboard-check' },
                        { key: 'ai-assistant', label: 'AI教学助手', icon: 'fas fa-robot' }
                    ]
                },
                {
                    section: '个人中心',
                    items: [
                        { key: 'profile', label: '个人档案', icon: 'fas fa-user' },
                        { key: 'messages', label: '消息中心', icon: 'fas fa-bell', badge: 2 }
                    ]
                }
            ],
            teacher: [
                {
                    section: '概览',
                    items: [
                        { key: 'dashboard', label: '带教工作台', icon: 'fas fa-tachometer-alt' }
                    ]
                },
                {
                    section: '带教管理',
                    items: [
                        { key: 'teaching-students', label: '带教学员', icon: 'fas fa-users' },
                        { key: 'assessment', label: '考核评价', icon: 'fas fa-clipboard-check' },
                        { key: 'teaching-activities', label: '教学活动', icon: 'fas fa-book-open' }
                    ]
                },
                {
                    section: '教学工具',
                    items: [
                        { key: 'ai-assistant', label: 'AI教学助手', icon: 'fas fa-robot' },
                        { key: 'teaching-materials', label: '教学资料', icon: 'fas fa-folder-open' }
                    ]
                },
                {
                    section: '个人中心',
                    items: [
                        { key: 'profile', label: '个人档案', icon: 'fas fa-user' },
                        { key: 'messages', label: '消息中心', icon: 'fas fa-bell', badge: 1 }
                    ]
                }
            ]
        };
        
        this.init();
    }
    
    init() {
        // 注册路由
        this.registerRoutes();
        
        // 监听认证状态变化
        document.addEventListener('userChanged', (e) => {
            this.handleUserChanged(e.detail);
        });
        
        // 监听浏览器前进后退
        window.addEventListener('popstate', (e) => {
            this.handlePopState(e);
        });
    }
    
    /**
     * 注册路由
     */
    registerRoutes() {
        // 仪表板路由
        this.register('dashboard', {
            title: '仪表板',
            component: 'DashboardPage',
            template: 'pages/dashboard.html'
        });
        
        // 档案管理路由
        this.register('archives-student', {
            title: '学员档案',
            component: 'StudentArchivesPage',
            template: 'pages/archives/student.html'
        });
        
        this.register('archives-teacher', {
            title: '教师档案',
            component: 'TeacherArchivesPage',
            template: 'pages/archives/teacher.html'
        });
        
        // 培训管理路由
        this.register('rotation', {
            title: '轮转安排',
            component: 'RotationPage',
            template: 'pages/rotation.html'
        });
        
        this.register('students', {
            title: '学员管理',
            component: 'StudentsPage',
            template: 'pages/students.html'
        });
        
        this.register('teaching', {
            title: '教学活动',
            component: 'TeachingPage',
            template: 'pages/teaching.html'
        });
        
        this.register('assessment', {
            title: '考核管理',
            component: 'AssessmentPage',
            template: 'pages/assessment.html'
        });
        
        // 导师专用路由
        this.register('guided-students', {
            title: '指导学员',
            component: 'GuidedStudentsPage',
            template: 'pages/mentor/guided-students.html'
        });
        
        this.register('communication-review', {
            title: '交流记录审核',
            component: 'CommunicationReviewPage',
            template: 'pages/mentor/communication-review.html'
        });
        
        this.register('rotation-supervision', {
            title: '轮转监督',
            component: 'RotationSupervisionPage',
            template: 'pages/mentor/rotation-supervision.html'
        });
        
        // 带教老师路由
        this.register('teaching-students', {
            title: '带教学员',
            component: 'TeachingStudentsPage',
            template: 'pages/teacher/teaching-students.html'
        });
        
        this.register('teaching-activities', {
            title: '教学活动',
            component: 'TeachingActivitiesPage',
            template: 'pages/teacher/teaching-activities.html'
        });
        
        this.register('ai-assistant', {
            title: 'AI教学助手',
            component: 'AIAssistantPage',
            template: 'pages/ai-assistant.html'
        });
        
        // 通用路由
        this.register('profile', {
            title: '个人档案',
            component: 'ProfilePage',
            template: 'pages/profile.html'
        });
        
        this.register('messages', {
            title: '消息中心',
            component: 'MessagesPage',
            template: 'pages/messages.html'
        });
        
        this.register('reports', {
            title: '统计报表',
            component: 'ReportsPage',
            template: 'pages/reports.html'
        });
        
        this.register('settings', {
            title: '系统设置',
            component: 'SettingsPage',
            template: 'pages/settings.html'
        });
    }
    
    /**
     * 注册路由
     */
    register(path, config) {
        this.routes.set(path, config);
    }
    
    /**
     * 处理用户变更
     */
    handleUserChanged(data) {
        const { role } = data;
        
        // 更新侧边栏菜单
        this.updateSidebar(role);
        
        // 导航到默认页面
        this.navigate(this.defaultRoute);
    }
    
    /**
     * 更新侧边栏菜单
     */
    updateSidebar(role) {
        const sidebarNav = document.getElementById('sidebarNav');
        if (!sidebarNav) return;
        
        const menuConfig = this.menuConfigs[role] || [];
        
        sidebarNav.innerHTML = menuConfig.map(section => `
            <div class="nav-section">
                <div class="nav-section-title">${section.section}</div>
                <ul class="nav-menu">
                    ${section.items.map(item => `
                        <li class="nav-menu-item">
                            <a href="#" class="nav-menu-link" data-route="${item.key}">
                                <i class="nav-menu-icon ${item.icon}"></i>
                                <span class="nav-menu-text">${item.label}</span>
                                ${item.badge ? `<span class="nav-menu-badge">${item.badge}</span>` : ''}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `).join('');
        
        // 绑定菜单点击事件
        this.bindMenuEvents();
    }
    
    /**
     * 绑定菜单事件
     */
    bindMenuEvents() {
        const menuLinks = document.querySelectorAll('.nav-menu-link');
        menuLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('data-route');
                if (route) {
                    this.navigate(route);
                }
            });
        });
    }
    
    /**
     * 导航到指定路由
     */
    async navigate(path, params = {}) {
        const route = this.routes.get(path);
        if (!route) {
            console.error(`路由不存在: ${path}`);
            return;
        }
        
        try {
            // 显示加载状态
            this.showLoading(true);
            
            // 更新当前路由
            this.currentRoute = path;
            
            // 更新URL（不刷新页面）
            history.pushState({ route: path, params }, route.title, `#${path}`);
            
            // 更新面包屑
            this.updateBreadcrumb(route.title);
            
            // 更新菜单激活状态
            this.updateActiveMenu(path);
            
            // 加载页面内容
            await this.loadPage(route, params);
            
        } catch (error) {
            console.error('导航失败:', error);
            this.showError('页面加载失败，请重试');
        } finally {
            this.showLoading(false);
        }
    }
    
    /**
     * 加载页面内容
     */
    async loadPage(route, params) {
        const pageContent = document.getElementById('pageContent');
        if (!pageContent) return;
        
        try {
            // 加载页面模板
            const template = await this.loadTemplate(route.template);
            
            // 渲染页面
            pageContent.innerHTML = template;
            
            // 初始化页面组件
            if (route.component && window[route.component]) {
                const component = new window[route.component](params);
                if (component.init) {
                    component.init();
                }
            }
            
        } catch (error) {
            console.error('加载页面失败:', error);
            pageContent.innerHTML = this.getErrorTemplate(error.message);
        }
    }
    
    /**
     * 加载模板
     */
    async loadTemplate(templatePath) {
        // 简单的模板加载实现
        // 实际项目中可能需要更复杂的模板系统
        return new Promise((resolve) => {
            // 模拟异步加载
            setTimeout(() => {
                resolve(this.getDefaultTemplate(templatePath));
            }, 300);
        });
    }
    
    /**
     * 获取默认模板
     */
    getDefaultTemplate(templatePath) {
        const templates = {
            'pages/dashboard.html': `
                <div class="page-header">
                    <h1 class="page-title">仪表板</h1>
                    <p class="page-subtitle">欢迎使用住院医师规范化培训管理系统</p>
                </div>
                <div class="dashboard-content">
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-users"></i>
                            </div>
                            <div class="stat-info">
                                <h3>总学员数</h3>
                                <p class="stat-number">156</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-user-check"></i>
                            </div>
                            <div class="stat-info">
                                <h3>在培人数</h3>
                                <p class="stat-number">142</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-file-alt"></i>
                            </div>
                            <div class="stat-info">
                                <h3>待审核档案</h3>
                                <p class="stat-number">8</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-clipboard-check"></i>
                            </div>
                            <div class="stat-info">
                                <h3>本月考试</h3>
                                <p class="stat-number">3</p>
                            </div>
                        </div>
                    </div>
                    <div class="charts-section">
                        <div class="chart-card">
                            <h3>培训进度统计</h3>
                            <div class="chart-placeholder">
                                <p>图表区域 - 培训进度统计</p>
                            </div>
                        </div>
                        <div class="chart-card">
                            <h3>部门分布</h3>
                            <div class="chart-placeholder">
                                <p>图表区域 - 部门分布</p>
                            </div>
                        </div>
                    </div>
                </div>
            `,
            default: `
                <div class="page-header">
                    <h1 class="page-title">页面开发中</h1>
                    <p class="page-subtitle">该页面正在开发中，敬请期待</p>
                </div>
                <div class="empty-state">
                    <div class="empty-icon">
                        <i class="fas fa-tools"></i>
                    </div>
                    <p class="empty-text">页面功能正在开发中...</p>
                </div>
            `
        };
        
        return templates[templatePath] || templates.default;
    }
    
    /**
     * 获取错误模板
     */
    getErrorTemplate(message) {
        return `
            <div class="page-header">
                <h1 class="page-title">加载失败</h1>
                <p class="page-subtitle">页面加载时发生错误</p>
            </div>
            <div class="empty-state">
                <div class="empty-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <p class="empty-text">${message}</p>
                <button class="btn btn-primary" onclick="location.reload()">重新加载</button>
            </div>
        `;
    }
    
    /**
     * 更新面包屑
     */
    updateBreadcrumb(title) {
        const breadcrumb = document.getElementById('breadcrumbPath');
        if (breadcrumb) {
            breadcrumb.textContent = title;
        }
    }
    
    /**
     * 更新菜单激活状态
     */
    updateActiveMenu(path) {
        // 清除所有激活状态
        document.querySelectorAll('.nav-menu-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // 设置当前激活状态
        const activeLink = document.querySelector(`[data-route="${path}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    /**
     * 处理浏览器前进后退
     */
    handlePopState(e) {
        if (e.state && e.state.route) {
            this.navigate(e.state.route, e.state.params);
        }
    }
    
    /**
     * 重新加载当前页面
     */
    reload() {
        if (this.currentRoute) {
            this.navigate(this.currentRoute);
        }
    }
    
    /**
     * 显示加载状态
     */
    showLoading(show) {
        // 可以在这里添加页面级别的加载状态
        const pageContent = document.getElementById('pageContent');
        if (pageContent && show) {
            pageContent.style.opacity = '0.5';
        } else if (pageContent) {
            pageContent.style.opacity = '1';
        }
    }
    
    /**
     * 显示错误信息
     */
    showError(message) {
        // 简单的错误提示实现
        console.error(message);
    }
    
    /**
     * 获取当前路由
     */
    getCurrentRoute() {
        return this.currentRoute;
    }
    
    /**
     * 获取路由配置
     */
    getRoute(path) {
        return this.routes.get(path);
    }
}

// 创建全局路由管理器实例
window.router = new Router();