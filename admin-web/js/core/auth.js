/**
 * 认证管理模块
 * 处理用户登录、角色切换、权限验证等功能
 */

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.currentRole = null;
        this.permissions = {};
        this.sessionKey = 'admin_session';
        
        // 角色配置
        this.roleConfigs = {
            admin: {
                name: '科室管理员',
                icon: 'fas fa-users-cog',
                color: 'var(--admin-primary)',
                description: '科室培训工作的全面管理'
            },
            mentor: {
                name: '导师',
                icon: 'fas fa-user-tie',
                color: 'var(--mentor-primary)',
                description: '学员指导与培训监督'
            },
            teacher: {
                name: '带教老师',
                icon: 'fas fa-chalkboard-teacher',
                color: 'var(--teacher-primary)',
                description: '教学管理与学员指导'
            }
        };
        
        this.init();
    }
    
    init() {
        // 尝试从本地存储恢复会话
        this.restoreSession();
        
        // 绑定登录表单事件
        this.bindLoginForm();
    }
    
    /**
     * 绑定登录表单事件
     */
    bindLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
    }
    
    /**
     * 处理登录
     */
    async handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const role = document.getElementById('role').value;
        const remember = document.getElementById('remember').checked;
        
        if (!username || !password || !role) {
            this.showError('请填写完整的登录信息');
            return;
        }
        
        try {
            // 显示加载状态
            this.showLoading(true);
            
            // 模拟登录验证（实际项目中应该调用API）
            await this.simulateLogin(username, password, role);
            
            // 创建用户会话
            const user = {
                id: Date.now(),
                username: username,
                name: this.getUserDisplayName(username),
                department: '内科',
                roles: this.getUserRoles(username),
                loginTime: new Date().toISOString()
            };
            
            // 设置当前用户和角色
            this.setCurrentUser(user, role);
            
            // 保存会话
            if (remember) {
                this.saveSession();
            }
            
            // 跳转到主应用
            this.redirectToMain();
            
        } catch (error) {
            this.showError(error.message);
        } finally {
            this.showLoading(false);
        }
    }
    
    /**
     * 模拟登录验证
     */
    async simulateLogin(username, password, role) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // 简单的用户验证逻辑
                const validUsers = {
                    'admin': { password: '123456', roles: ['admin', 'mentor', 'teacher'] },
                    'mentor': { password: '123456', roles: ['mentor', 'teacher'] },
                    'teacher': { password: '123456', roles: ['teacher'] }
                };
                
                const user = validUsers[username];
                if (!user || user.password !== password) {
                    reject(new Error('用户名或密码错误'));
                    return;
                }
                
                if (!user.roles.includes(role)) {
                    reject(new Error('您没有该角色的访问权限'));
                    return;
                }
                
                resolve();
            }, 1000);
        });
    }
    
    /**
     * 获取用户显示名称
     */
    getUserDisplayName(username) {
        const nameMap = {
            'admin': '张管理员',
            'mentor': '李导师',
            'teacher': '王老师'
        };
        return nameMap[username] || username;
    }
    
    /**
     * 获取用户角色列表
     */
    getUserRoles(username) {
        const roleMap = {
            'admin': ['admin', 'mentor', 'teacher'],
            'mentor': ['mentor', 'teacher'],
            'teacher': ['teacher']
        };
        return roleMap[username] || ['teacher'];
    }
    
    /**
     * 设置当前用户和角色
     */
    setCurrentUser(user, role) {
        this.currentUser = user;
        this.currentRole = role;
        this.loadPermissions(role);
        
        // 更新UI主题
        this.updateTheme(role);
        
        // 触发用户变更事件
        this.dispatchEvent('userChanged', { user, role });
    }
    
    /**
     * 加载角色权限
     */
    loadPermissions(role) {
        // 权限配置
        const permissionConfigs = {
            admin: {
                dashboard: { view: true, edit: true },
                archives: { view: true, edit: true, approve: true, export: true },
                rotation: { view: true, edit: true, create: true, delete: true },
                students: { view: true, edit: true, assign: true, manage: true },
                teaching: { view: true, edit: true, create: true, approve: true },
                assessment: { view: true, input: true, analyze: true, export: true },
                messages: { view: true, send: true, manage: true }
            },
            mentor: {
                dashboard: { view: true, edit: false },
                archives: { view: true, edit: true, approve: false, export: true },
                rotation: { view: true, edit: false, create: false, delete: false },
                students: { view: true, edit: true, assign: false, manage: true },
                teaching: { view: true, edit: true, create: true, approve: false },
                assessment: { view: true, input: true, analyze: true, export: false },
                messages: { view: true, send: true, manage: false },
                communication: { view: true, approve: true, manage: true }
            },
            teacher: {
                dashboard: { view: true, edit: false },
                archives: { view: true, edit: true, approve: false, export: false },
                rotation: { view: true, edit: false, create: false, delete: false },
                students: { view: true, edit: false, assign: false, manage: false },
                teaching: { view: true, edit: true, create: true, approve: false },
                assessment: { view: true, input: true, analyze: false, export: false },
                messages: { view: true, send: false, manage: false }
            }
        };
        
        this.permissions = permissionConfigs[role] || {};
    }
    
    /**
     * 检查权限
     */
    hasPermission(module, action) {
        return this.permissions[module] && this.permissions[module][action];
    }
    
    /**
     * 角色切换
     */
    async switchRole(newRole) {
        if (!this.currentUser || !this.currentUser.roles.includes(newRole)) {
            throw new Error('您没有该角色的访问权限');
        }
        
        this.setCurrentUser(this.currentUser, newRole);
        this.saveSession();
        
        // 重新加载页面内容
        if (window.router) {
            window.router.reload();
        }
    }
    
    /**
     * 更新主题
     */
    updateTheme(role) {
        const body = document.body;
        body.className = body.className.replace(/theme-\w+/g, '');
        body.classList.add(`theme-${role}`);
    }
    
    /**
     * 保存会话
     */
    saveSession() {
        const session = {
            user: this.currentUser,
            role: this.currentRole,
            timestamp: Date.now()
        };
        localStorage.setItem(this.sessionKey, JSON.stringify(session));
    }
    
    /**
     * 恢复会话
     */
    restoreSession() {
        try {
            const sessionData = localStorage.getItem(this.sessionKey);
            if (!sessionData) return false;
            
            const session = JSON.parse(sessionData);
            const now = Date.now();
            const sessionAge = now - session.timestamp;
            
            // 会话有效期24小时
            if (sessionAge > 24 * 60 * 60 * 1000) {
                this.clearSession();
                return false;
            }
            
            this.setCurrentUser(session.user, session.role);
            return true;
            
        } catch (error) {
            console.error('恢复会话失败:', error);
            this.clearSession();
            return false;
        }
    }
    
    /**
     * 清除会话
     */
    clearSession() {
        localStorage.removeItem(this.sessionKey);
        this.currentUser = null;
        this.currentRole = null;
        this.permissions = {};
    }
    
    /**
     * 登出
     */
    logout() {
        this.clearSession();
        this.redirectToLogin();
        this.dispatchEvent('userLogout');
    }
    
    /**
     * 跳转到主应用
     */
    redirectToMain() {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        
        // 初始化主应用
        if (window.app) {
            window.app.init();
        }
    }
    
    /**
     * 跳转到登录页
     */
    redirectToLogin() {
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('loginPage').classList.remove('hidden');
        
        // 清空表单
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
        }
    }
    
    /**
     * 显示错误信息
     */
    showError(message) {
        // 简单的错误提示实现
        alert(message);
    }
    
    /**
     * 显示加载状态
     */
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.toggle('hidden', !show);
        }
    }
    
    /**
     * 触发自定义事件
     */
    dispatchEvent(eventName, data = {}) {
        const event = new CustomEvent(eventName, { detail: data });
        document.dispatchEvent(event);
    }
    
    /**
     * 获取当前用户信息
     */
    getCurrentUser() {
        return this.currentUser;
    }
    
    /**
     * 获取当前角色
     */
    getCurrentRole() {
        return this.currentRole;
    }
    
    /**
     * 获取角色配置
     */
    getRoleConfig(role) {
        return this.roleConfigs[role];
    }
    
    /**
     * 获取用户所有角色
     */
    getUserRoleConfigs() {
        if (!this.currentUser) return [];
        
        return this.currentUser.roles.map(role => ({
            ...this.roleConfigs[role],
            key: role,
            active: role === this.currentRole
        }));
    }
    
    /**
     * 检查是否已登录
     */
    isAuthenticated() {
        return this.currentUser !== null && this.currentRole !== null;
    }
}

// 创建全局认证管理器实例
window.authManager = new AuthManager();