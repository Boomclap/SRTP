// 主要交互脚本
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有界面按钮和iframe
    const interfaceButtons = document.querySelectorAll('.interface-btn');
    const prototypeFrame = document.getElementById('prototype-frame');
    
    // 界面切换功能
    interfaceButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的激活状态
            interfaceButtons.forEach(btn => btn.classList.remove('active'));
            
            // 激活当前按钮
            this.classList.add('active');
            
            // 切换iframe内容
            const targetPage = this.getAttribute('data-page');
            if (targetPage && prototypeFrame) {
                prototypeFrame.src = targetPage;
            }
        });
    });
    
    // 添加键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key >= '1' && e.key <= '8') {
            const index = parseInt(e.key) - 1;
            if (interfaceButtons[index]) {
                interfaceButtons[index].click();
            }
        }
    });

    // 监听来自iframe的消息
    window.addEventListener('message', function(event) {
        if (event.data.action === 'navigate') {
            const targetPage = event.data.page;
            if (prototypeFrame) {
                prototypeFrame.src = targetPage;
                
                // 更新对应的按钮状态
                interfaceButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-page') === targetPage) {
                        btn.classList.add('active');
                    }
                });
            }
        }
    });
});

// 设备框架交互效果
function addDeviceInteractions() {
    const deviceFrame = document.querySelector('.device-frame');
    
    if (deviceFrame) {
        // 添加点击涟漪效果
        deviceFrame.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple-effect';
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
}

// 响应式适配
function handleResponsiveLayout() {
    const deviceContainer = document.querySelector('.device-container');
    const interfaceControls = document.querySelector('.interface-controls');
    
    function updateLayout() {
        const windowWidth = window.innerWidth;
        
        if (windowWidth < 768) {
            // 移动端布局调整
            document.body.style.flexDirection = 'column';
            if (deviceContainer) {
                deviceContainer.style.order = '2';
            }
            if (interfaceControls) {
                interfaceControls.style.order = '1';
            }
        } else {
            // 桌面端布局
            document.body.style.flexDirection = 'row';
            if (deviceContainer) {
                deviceContainer.style.order = '1';
            }
            if (interfaceControls) {
                interfaceControls.style.order = '2';
            }
        }
    }
    
    // 初始化和窗口大小变化时更新布局
    updateLayout();
    window.addEventListener('resize', updateLayout);
}

// 初始化所有交互功能
document.addEventListener('DOMContentLoaded', function() {
    addDeviceInteractions();
    handleResponsiveLayout();
});

// 工具函数：格式化时间
function formatTime(date = new Date()) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

// 工具函数：生成状态栏HTML
function generateStatusBar() {
    const currentTime = formatTime();
    return `
        <div class="status-bar">
            <div class="status-left">
                <span>${currentTime}</span>
            </div>
            <div class="status-right">
                <i class="fas fa-signal"></i>
                <i class="fas fa-wifi"></i>
                <i class="fas fa-battery-three-quarters"></i>
            </div>
        </div>
    `;
}

// 工具函数：生成底部导航HTML
function generateBottomNav(activeTab = 'home') {
    const navItems = [
        { id: 'home', icon: 'fas fa-home', label: '首页' },
        { id: 'profile', icon: 'fas fa-user', label: '档案' },
        { id: 'activities', icon: 'fas fa-chalkboard-teacher', label: '活动' },
        { id: 'exams', icon: 'fas fa-clipboard-check', label: '考试' },
        { id: 'settings', icon: 'fas fa-cog', label: '我的' }
    ];
    
    const navItemsHTML = navItems.map(item => `
        <a href="#" class="nav-item ${item.id === activeTab ? 'active' : ''}" data-tab="${item.id}">
            <i class="${item.icon}"></i>
            <span>${item.label}</span>
        </a>
    `).join('');
    
    return `
        <nav class="bottom-nav">
            <div class="nav-items">
                ${navItemsHTML}
            </div>
        </nav>
    `;
}

// 导出工具函数供页面使用
window.AppUtils = {
    formatTime,
    generateStatusBar,
    generateBottomNav
};