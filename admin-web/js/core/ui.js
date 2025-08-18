/**
 * UI管理模块
 * 处理界面交互、下拉菜单、通知等UI功能
 */

class UIManager {
    constructor() {
        this.dropdowns = new Map();
        this.notifications = [];
        this.sidebarCollapsed = false;
        
        this.init();
    }
    
    init() {
        // 绑定UI事件
        this.bindEvents();
        
        // 初始化下拉菜单
        this.initDropdowns();
        
        // 监听认证状态变化
        document.addEventListener('userChanged', (e) => {
            this.handleUserChanged(e.detail);
        });
        
        // 监听窗口大小变化
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    /**
     * 绑定UI事件
     */
    bindEvents() {
        // 侧边栏切换
        const sidebarToggle = document.getElementById('sidebarToggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }
        
        // 通知按钮
        const notificationBtn = document.getElementById('notificationBtn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown('notification');
            });
        }
        
        // 角色切换按钮
        const roleSwitchBtn = document.getElementById('roleSwitchBtn');
        if (roleSwitchBtn) {
            roleSwitchBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown('roleSwitch');
            });
        }
        
        // 用户菜单按钮
        const userMenuBtn = document.getElementById('userMenuBtn');
        if (userMenuBtn) {
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown('userMenu');
            });
        }
        
        // 登出按钮
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
        
        // 点击外部关闭下拉菜单
        document.addEventListener('click', () => {
            this.closeAllDropdowns();
        });
        
        // 阻止下拉菜单内部点击冒泡
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        });
    }
    
    /**
     * 初始化下拉菜单
     */
    initDropdowns() {
        this.dropdowns.set('notification', {
            trigger: 'notificationBtn',
            menu: 'notificationDropdown',
            isOpen: false
        });
        
        this.dropdowns.set('roleSwitch', {
            trigger: 'roleSwitchBtn',
            menu: 'roleSwitchDropdown',
            isOpen: false
        });
        
        this.dropdowns.set('userMenu', {
            trigger: 'userMenuBtn',
            menu: 'userMenuDropdown',
            isOpen: false
        });
    }
    
    /**
     * 处理用户变更
     */
    handleUserChanged(data) {
        const { user, role } = data;
        
        // 更新用户信息显示
        this.updateUserInfo(user, role);
        
        // 更新角色切换菜单
        this.updateRoleSwitchMenu();
        
        // 加载通知数据
        this.loadNotifications();
    }
    
    /**
     * 更新用户信息显示
     */
    updateUserInfo(user, role) {
        // 更新当前角色显示
        const currentRole = document.getElementById('currentRole');
        if (currentRole && window.authManager) {
            const roleConfig = window.authManager.getRoleConfig(role);
            currentRole.textContent = roleConfig ? roleConfig.name : role;
        }
        
        // 更新用户名显示
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = user.name || user.username;
        }
        
        // 更新用户详细信息
        const userFullName = document.getElementById('userFullName');
        if (userFullName) {
            userFullName.textContent = user.name || user.username;
        }
        
        const userDepartment = document.getElementById('userDepartment');
        if (userDepartment) {
            userDepartment.textContent = user.department || '未设置';
        }
    }
    
    /**
     * 更新角色切换菜单
     */
    updateRoleSwitchMenu() {
        const roleList = document.querySelector('#roleSwitchDropdown .role-list');
        if (!roleList || !window.authManager) return;
        
        const roleConfigs = window.authManager.getUserRoleConfigs();
        
        roleList.innerHTML = roleConfigs.map(role => `
            <a href="#" class="role-item ${role.active ? 'active' : ''}" data-role="${role.key}">
                <div class="role-icon ${role.key}">
                    <i class="${role.icon}"></i>
                </div>
                <div class="role-info">
                    <div class="role-name">${role.name}</div>
                    <div class="role-desc">${role.description}</div>
                </div>
            </a>
        `).join('');
        
        // 绑定角色切换事件
        roleList.querySelectorAll('.role-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const roleKey = item.getAttribute('data-role');
                if (roleKey && !item.classList.contains('active')) {
                    this.switchRole(roleKey);
                }
            });
        });
    }
    
    /**
     * 切换角色
     */
    async switchRole(role) {
        try {
            await window.authManager.switchRole(role);
            this.closeAllDropdowns();
            this.showToast('角色切换成功', 'success');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    /**
     * 加载通知数据
     */
    loadNotifications() {
        // 模拟通知数据
        this.notifications = [
            {
                id: 1,
                type: 'info',
                title: '档案审核提醒',
                message: '您有3个学员档案待审核',
                time: '5分钟前',
                unread: true
            },
            {
                id: 2,
                type: 'warning',
                title: '轮转冲突',
                message: '检测到轮转安排存在时间冲突',
                time: '1小时前',
                unread: true
            },
            {
                id: 3,
                type: 'success',
                title: '考试推送成功',
                message: '本月考试已成功推送给所有学员',
                time: '2小时前',
                unread: false
            }
        ];
        
        this.updateNotificationDisplay();
    }
    
    /**
     * 更新通知显示
     */
    updateNotificationDisplay() {
        // 更新通知徽章
        const badge = document.querySelector('.notification-badge');
        const unreadCount = this.notifications.filter(n => n.unread).length;
        
        if (badge) {
            if (unreadCount > 0) {
                badge.textContent = unreadCount;
                badge.style.display = 'block';
            } else {
                badge.style.display = 'none';
            }
        }
        
        // 更新通知列表
        const notificationList = document.querySelector('.notification-list');
        if (notificationList) {
            notificationList.innerHTML = this.notifications.map(notification => `
                <div class="notification-item ${notification.unread ? 'unread' : ''}" data-id="${notification.id}">
                    <div class="notification-content">
                        <div class="notification-icon ${notification.type}">
                            <i class="fas fa-${this.getNotificationIcon(notification.type)}"></i>
                        </div>
                        <div class="notification-body">
                            <div class="notification-title">${notification.title}</div>
                            <div class="notification-message">${notification.message}</div>
                            <div class="notification-time">${notification.time}</div>
                        </div>
                    </div>
                </div>
            `).join('');
            
            // 绑定通知点击事件
            notificationList.querySelectorAll('.notification-item').forEach(item => {
                item.addEventListener('click', () => {
                    const id = parseInt(item.getAttribute('data-id'));
                    this.markNotificationAsRead(id);
                });
            });
        }
    }
    
    /**
     * 获取通知图标
     */
    getNotificationIcon(type) {
        const icons = {
            info: 'info-circle',
            warning: 'exclamation-triangle',
            success: 'check-circle',
            error: 'times-circle'
        };
        return icons[type] || 'bell';
    }
    
    /**
     * 标记通知为已读
     */
    markNotificationAsRead(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification) {
            notification.unread = false;
            this.updateNotificationDisplay();
        }
    }
    
    /**
     * 标记所有通知为已读
     */
    markAllNotificationsAsRead() {
        this.notifications.forEach(n => n.unread = false);
        this.updateNotificationDisplay();
    }
    
    /**
     * 切换侧边栏
     */
    toggleSidebar() {
        const mainApp = document.getElementById('mainApp');
        const sidebar = document.getElementById('sidebar');
        
        if (window.innerWidth <= 1024) {
            // 移动端：显示/隐藏侧边栏
            sidebar.classList.toggle('open');
        } else {
            // 桌面端：折叠/展开侧边栏
            this.sidebarCollapsed = !this.sidebarCollapsed;
            mainApp.classList.toggle('sidebar-collapsed', this.sidebarCollapsed);
        }
    }
    
    /**
     * 切换下拉菜单
     */
    toggleDropdown(name) {
        const dropdown = this.dropdowns.get(name);
        if (!dropdown) return;
        
        // 关闭其他下拉菜单
        this.dropdowns.forEach((item, key) => {
            if (key !== name && item.isOpen) {
                this.closeDropdown(key);
            }
        });
        
        // 切换当前下拉菜单
        if (dropdown.isOpen) {
            this.closeDropdown(name);
        } else {
            this.openDropdown(name);
        }
    }
    
    /**
     * 打开下拉菜单
     */
    openDropdown(name) {
        const dropdown = this.dropdowns.get(name);
        if (!dropdown) return;
        
        const menu = document.getElementById(dropdown.menu);
        if (menu) {
            menu.classList.remove('hidden');
            dropdown.isOpen = true;
        }
    }
    
    /**
     * 关闭下拉菜单
     */
    closeDropdown(name) {
        const dropdown = this.dropdowns.get(name);
        if (!dropdown) return;
        
        const menu = document.getElementById(dropdown.menu);
        if (menu) {
            menu.classList.add('hidden');
            dropdown.isOpen = false;
        }
    }
    
    /**
     * 关闭所有下拉菜单
     */
    closeAllDropdowns() {
        this.dropdowns.forEach((dropdown, name) => {
            if (dropdown.isOpen) {
                this.closeDropdown(name);
            }
        });
    }
    
    /**
     * 处理窗口大小变化
     */
    handleResize() {
        // 在移动端自动关闭侧边栏
        if (window.innerWidth <= 1024) {
            const sidebar = document.getElementById('sidebar');
            if (sidebar) {
                sidebar.classList.remove('open');
            }
        }
        
        // 关闭所有下拉菜单
        this.closeAllDropdowns();
    }
    
    /**
     * 处理登出
     */
    handleLogout() {
        if (confirm('确定要退出登录吗？')) {
            window.authManager.logout();
        }
    }
    
    /**
     * 显示Toast提示
     */
    showToast(message, type = 'info', duration = 3000) {
        // 创建Toast元素
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // 添加到页面
        document.body.appendChild(toast);
        
        // 自动移除
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, duration);
    }
    
    /**
     * 显示确认对话框
     */
    showConfirm(message, callback) {
        if (confirm(message)) {
            callback();
        }
    }
    
    /**
     * 显示模态框
     */
    showModal(title, content, actions = []) {
        // 简单的模态框实现
        // 实际项目中可能需要更复杂的模态框系统
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                <div class="modal-actions">
                    ${actions.map(action => `
                        <button class="btn ${action.class || 'btn-secondary'}" data-action="${action.key}">
                            ${action.label}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        
        // 绑定事件
        modal.querySelector('.modal-close').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
        
        // 绑定操作按钮事件
        actions.forEach(action => {
            const btn = modal.querySelector(`[data-action="${action.key}"]`);
            if (btn && action.handler) {
                btn.addEventListener('click', () => {
                    action.handler();
                    this.closeModal(modal);
                });
            }
        });
        
        // 添加到页面
        document.body.appendChild(modal);
        
        return modal;
    }
    
    /**
     * 关闭模态框
     */
    closeModal(modal) {
        if (modal && modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }
    
    /**
     * 获取侧边栏状态
     */
    getSidebarState() {
        return {
            collapsed: this.sidebarCollapsed,
            mobile: window.innerWidth <= 1024
        };
    }
}

// 创建全局UI管理器实例
window.uiManager = new UIManager();