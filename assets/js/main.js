// 四APP原型展示主要交互脚本
document.addEventListener('DOMContentLoaded', function() {
    // APP配置信息
    const appConfigs = {
        student: {
            name: '学员APP',
            desc: '专为住院医师设计的学习管理平台',
            url: 'student-app/index.html',
            color: '#2563EB'
        },
        teacher: {
            name: '带教老师APP', 
            desc: '高效的教学管理与学员指导工具',
            url: 'teacher-app/index.html',
            color: '#059669'
        },
        mentor: {
            name: '导师APP',
            desc: '全面的学员指导与培训监督平台', 
            url: 'mentor-app/index.html',
            color: '#7C3AED'
        },
        admin: {
            name: '科室管理员APP',
            desc: '科室培训工作的全面管理系统',
            url: 'admin-app/index.html', 
            color: '#EA580C'
        }
    };

    // APP卡片点击事件处理
    const appCards = document.querySelectorAll('.app-card');
    const deviceShowcase = document.getElementById('deviceShowcase');
    const prototypeFrame = document.getElementById('prototype-frame');
    const currentAppName = document.getElementById('current-app-name');
    const currentAppDesc = document.getElementById('current-app-desc');

    if (appCards.length > 0) {
        appCards.forEach(card => {
            card.addEventListener('click', function() {
                const appType = this.getAttribute('data-app');
                const config = appConfigs[appType];
                
                if (config && deviceShowcase && prototypeFrame) {
                    // 更新设备信息
                    if (currentAppName) currentAppName.textContent = config.name;
                    if (currentAppDesc) currentAppDesc.textContent = config.desc;
                    
                    // 加载APP页面
                    prototypeFrame.src = config.url;
                    
                    // 显示设备预览
                    deviceShowcase.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    // 更新活跃状态
                    appCards.forEach(c => c.classList.remove('active'));
                    this.classList.add('active');
                }
            });
        });
    }

    // 键盘快捷键支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDevicePreview();
        } else if (e.key >= '1' && e.key <= '4') {
            const index = parseInt(e.key) - 1;
            if (appCards[index]) {
                appCards[index].click();
            }
        }
    });

    // 点击背景关闭预览
    if (deviceShowcase) {
        deviceShowcase.addEventListener('click', function(e) {
            if (e.target === this) {
                closeDevicePreview();
            }
        });
    }
});

// 关闭设备预览
function closeDevicePreview() {
    const deviceShowcase = document.getElementById('deviceShowcase');
    const appCards = document.querySelectorAll('.app-card');
    
    if (deviceShowcase) {
        deviceShowcase.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // 清除活跃状态
    if (appCards.length > 0) {
        appCards.forEach(card => card.classList.remove('active'));
    }
}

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