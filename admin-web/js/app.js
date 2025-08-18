/**
 * 主应用入口
 * 初始化应用、协调各个模块
 */

class AdminApp {
    constructor() {
        this.initialized = false;
        this.modules = {};
        
        this.init();
    }
    
    init() {
        if (this.initialized) return;
        
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.bootstrap();
            });
        } else {
            this.bootstrap();
        }
    }
    
    /**
     * 启动应用
     */
    bootstrap() {
        try {
            // 检查依赖模块
            this.checkDependencies();
            
            // 初始化模块
            this.initializeModules();
            
            // 检查认证状态
            this.checkAuthStatus();
            
            // 绑定全局事件
            this.bindGlobalEvents();
            
            // 标记为已初始化
            this.initialized = true;
            
            console.log('住院医师规范化培训统一后台管理系统启动成功');
            
        } catch (error) {
            console.error('应用启动失败:', error);
            this.handleStartupError(error);
        }
    }
    
    /**
     * 检查依赖模块
     */
    checkDependencies() {
        const requiredModules = ['authManager', 'router', 'uiManager'];
        const missingModules = [];
        
        requiredModules.forEach(module => {
            if (!window[module]) {
                missingModules.push(module);
            }
        });
        
        if (missingModules.length > 0) {
            throw new Error(`缺少必要模块: ${missingModules.join(', ')}`);
        }
    }
    
    /**
     * 初始化模块
     */
    initializeModules() {
        // 保存模块引用
        this.modules = {
            auth: window.authManager,
            router: window.router,
            ui: window.uiManager
        };
        
        // 初始化工具函数
        this.initUtils();
        
        // 初始化样式增强
        this.initStyleEnhancements();
    }
    
    /**
     * 初始化工具函数
     */
    initUtils() {
        // 添加全局工具函数
        window.utils = {
            // 格式化日期
            formatDate: (date, format = 'YYYY-MM-DD') => {
                const d = new Date(date);
                const year = d.getFullYear();
                const month = String(d.getMonth() + 1).padStart(2, '0');
                const day = String(d.getDate()).padStart(2, '0');
                const hour = String(d.getHours()).padStart(2, '0');
                const minute = String(d.getMinutes()).padStart(2, '0');
                
                return format
                    .replace('YYYY', year)
                    .replace('MM', month)
                    .replace('DD', day)
                    .replace('HH', hour)
                    .replace('mm', minute);
            },
            
            // 防抖函数
            debounce: (func, wait) => {
                let timeout;
                return function executedFunction(...args) {
                    const later = () => {
                        clearTimeout(timeout);
                        func(...args);
                    };
                    clearTimeout(timeout);
                    timeout = setTimeout(later, wait);
                };
            },
            
            // 节流函数
            throttle: (func, limit) => {
                let inThrottle;
                return function() {
                    const args = arguments;
                    const context = this;
                    if (!inThrottle) {
                        func.apply(context, args);
                        inThrottle = true;
                        setTimeout(() => inThrottle = false, limit);
                    }
                };
            },
            
            // 生成UUID
            generateUUID: () => {
                return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
                    const r = Math.random() * 16 | 0;
                    const v = c == 'x' ? r : (r & 0x3 | 0x8);
                    return v.toString(16);
                });
            },
            
            // 深拷贝
            deepClone: (obj) => {
                return JSON.parse(JSON.stringify(obj));
            },
            
            // 数组去重
            unique: (arr) => {
                return [...new Set(arr)];
            },
            
            // 格式化文件大小
            formatFileSize: (bytes) => {
                if (bytes === 0) return '0 Bytes';
                const k = 1024;
                const sizes = ['Bytes', 'KB', 'MB', 'GB'];
                const i = Math.floor(Math.log(bytes) / Math.log(k));
                return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
            }
        };
    }
    
    /**
     * 初始化样式增强
     */
    initStyleEnhancements() {
        // 添加仪表板样式
        const dashboardStyles = `
            <style>
                .dashboard-content {
                    padding: 0;
                }
                
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }
                
                .stat-card {
                    background: white;
                    border-radius: 0.75rem;
                    padding: 1.5rem;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    border: 1px solid var(--gray-200);
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                
                .stat-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 0.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--primary-color);
                    color: white;
                    font-size: 1.25rem;
                }
                
                .stat-info h3 {
                    font-size: 0.875rem;
                    color: var(--gray-600);
                    margin-bottom: 0.25rem;
                    font-weight: 500;
                }
                
                .stat-number {
                    font-size: 1.875rem;
                    font-weight: 700;
                    color: var(--gray-900);
                    margin: 0;
                }
                
                .charts-section {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 1.5rem;
                }
                
                .chart-card {
                    background: white;
                    border-radius: 0.75rem;
                    padding: 1.5rem;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    border: 1px solid var(--gray-200);
                }
                
                .chart-card h3 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: var(--gray-900);
                    margin-bottom: 1rem;
                }
                
                .chart-placeholder {
                    height: 200px;
                    background: var(--gray-50);
                    border-radius: 0.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--gray-500);
                    font-size: 0.875rem;
                }
                
                .empty-state {
                    text-align: center;
                    padding: 3rem 1rem;
                }
                
                .empty-icon {
                    width: 64px;
                    height: 64px;
                    background: var(--gray-100);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1rem;
                    color: var(--gray-400);
                    font-size: 1.5rem;
                }
                
                .empty-text {
                    color: var(--gray-500);
                    font-size: 0.875rem;
                    margin-bottom: 1rem;
                }
                
                .btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 1rem;
                    border: 1px solid var(--gray-300);
                    border-radius: 0.375rem;
                    font-size: 0.875rem;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    text-decoration: none;
                }
                
                .btn-primary {
                    background: var(--primary-color);
                    border-color: var(--primary-color);
                    color: white;
                }
                
                .btn-primary:hover {
                    background: var(--primary-dark);
                    border-color: var(--primary-dark);
                }
                
                .btn-secondary {
                    background: white;
                    color: var(--gray-700);
                }
                
                .btn-secondary:hover {
                    background: var(--gray-50);
                }
                
                .toast {
                    position: fixed;
                    top: 80px;
                    right: 1rem;
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    color: white;
                    font-size: 0.875rem;
                    z-index: 1000;
                    animation: slideInRight 0.3s ease-out;
                    min-width: 200px;
                }
                
                .toast-info {
                    background: var(--info);
                }
                
                .toast-success {
                    background: var(--success);
                }
                
                .toast-warning {
                    background: var(--warning);
                }
                
                .toast-error {
                    background: var(--error);
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @media (max-width: 768px) {
                    .stats-grid {
                        grid-template-columns: 1fr;
                        gap: 1rem;
                    }
                    
                    .charts-section {
                        grid-template-columns: 1fr;
                        gap: 1rem;
                    }
                    
                    .stat-card {
                        padding: 1rem;
                    }
                    
                    .chart-card {
                        padding: 1rem;
                    }
                    
                    .toast {
                        left: 1rem;
                        right: 1rem;
                        min-width: auto;
                    }
                }
            </style>
        `;
        
        document.head.insertAdjacentHTML('beforeend', dashboardStyles);
    }
    
    /**
     * 检查认证状态
     */
    checkAuthStatus() {
        if (this.modules.auth.isAuthenticated()) {
            // 已登录，显示主应用
            this.modules.auth.redirectToMain();
        } else {
            // 未登录，显示登录页面
            this.modules.auth.redirectToLogin();
        }
    }
    
    /**
     * 绑定全局事件
     */
    bindGlobalEvents() {
        // 监听认证状态变化
        document.addEventListener('userChanged', (e) => {
            console.log('用户状态变更:', e.detail);
        });
        
        document.addEventListener('userLogout', () => {
            console.log('用户已登出');
        });
        
        // 监听路由变化
        document.addEventListener('routeChanged', (e) => {
            console.log('路由变更:', e.detail);
        });
        
        // 监听错误事件
        window.addEventListener('error', (e) => {
            console.error('全局错误:', e.error);
            this.handleGlobalError(e.error);
        });
        
        // 监听未处理的Promise拒绝
        window.addEventListener('unhandledrejection', (e) => {
            console.error('未处理的Promise拒绝:', e.reason);
            this.handleGlobalError(e.reason);
        });
        
        // 监听键盘快捷键
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }
    
    /**
     * 处理键盘快捷键
     */
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + K: 快速搜索
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // TODO: 实现快速搜索功能
            console.log('快速搜索快捷键');
        }
        
        // Ctrl/Cmd + /: 显示快捷键帮助
        if ((e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            this.showKeyboardShortcuts();
        }
        
        // ESC: 关闭模态框和下拉菜单
        if (e.key === 'Escape') {
            this.modules.ui.closeAllDropdowns();
        }
    }
    
    /**
     * 显示键盘快捷键帮助
     */
    showKeyboardShortcuts() {
        const shortcuts = [
            { key: 'Ctrl + K', desc: '快速搜索' },
            { key: 'Ctrl + /', desc: '显示快捷键帮助' },
            { key: 'ESC', desc: '关闭弹窗' },
            { key: 'Alt + S', desc: '切换侧边栏' }
        ];
        
        const content = `
            <div class="shortcuts-help">
                <h4>键盘快捷键</h4>
                <div class="shortcuts-list">
                    ${shortcuts.map(shortcut => `
                        <div class="shortcut-item">
                            <kbd>${shortcut.key}</kbd>
                            <span>${shortcut.desc}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        this.modules.ui.showModal('键盘快捷键', content, [
            { key: 'close', label: '关闭', class: 'btn-primary' }
        ]);
    }
    
    /**
     * 处理启动错误
     */
    handleStartupError(error) {
        const errorMessage = `
            <div class="error-container">
                <h2>应用启动失败</h2>
                <p>系统在启动过程中遇到错误，请刷新页面重试。</p>
                <details>
                    <summary>错误详情</summary>
                    <pre>${error.message}</pre>
                </details>
                <button onclick="location.reload()" class="btn btn-primary">刷新页面</button>
            </div>
        `;
        
        document.body.innerHTML = errorMessage;
    }
    
    /**
     * 处理全局错误
     */
    handleGlobalError(error) {
        // 记录错误
        console.error('全局错误:', error);
        
        // 显示用户友好的错误提示
        if (this.modules.ui) {
            this.modules.ui.showToast('系统发生错误，请稍后重试', 'error');
        }
    }
    
    /**
     * 获取应用信息
     */
    getAppInfo() {
        return {
            name: '住院医师规范化培训统一后台管理系统',
            version: '1.0.0',
            initialized: this.initialized,
            modules: Object.keys(this.modules)
        };
    }
    
    /**
     * 重启应用
     */
    restart() {
        this.initialized = false;
        this.modules = {};
        this.bootstrap();
    }
}

// 创建并启动应用
window.app = new AdminApp();