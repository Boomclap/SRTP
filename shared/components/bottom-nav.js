// 通用底部导航组件
function createBottomNav(activePage = '') {
    return `
    <!-- 底部Tab导航 -->
    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div class="flex justify-around py-2">
            <button class="flex flex-col items-center py-1 px-4 ${activePage === 'home' ? 'text-blue-600' : 'text-gray-400'}" onclick="navigateToHome()">
                <i class="fas fa-home text-lg mb-1"></i>
                <span class="text-xs ${activePage === 'home' ? 'font-medium' : ''}">首页</span>
            </button>
            <button class="flex flex-col items-center py-1 px-4 ${activePage === 'messages' ? 'text-blue-600' : 'text-gray-400'}" onclick="navigateToMessages()">
                <div class="relative">
                    <i class="fas fa-bell text-lg mb-1"></i>
                    <span class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full hidden" id="navUnreadDot"></span>
                </div>
                <span class="text-xs ${activePage === 'messages' ? 'font-medium' : ''}">消息</span>
            </button>
            <button class="flex flex-col items-center py-1 px-4 ${activePage === 'profile' ? 'text-blue-600' : 'text-gray-400'}" onclick="navigateToProfile()">
                <i class="fas fa-user text-lg mb-1"></i>
                <span class="text-xs ${activePage === 'profile' ? 'font-medium' : ''}">我的</span>
            </button>
            <button class="flex flex-col items-center py-1 px-4 ${activePage === 'more' ? 'text-blue-600' : 'text-gray-400'}" onclick="showMoreMenu()">
                <i class="fas fa-th text-lg mb-1"></i>
                <span class="text-xs ${activePage === 'more' ? 'font-medium' : ''}">更多</span>
            </button>
        </div>
        <div class="safe-area-bottom"></div>
    </nav>

    <!-- 更多功能菜单 -->
    <div id="moreMenu" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
        <div class="flex items-end justify-center min-h-screen">
            <div class="bg-white rounded-t-2xl w-full max-h-[60vh] overflow-hidden">
                <div class="flex items-center justify-between p-5 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">更多功能</h3>
                    <button onclick="hideMoreMenu()" class="w-8 h-8 flex items-center justify-center text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="p-5">
                    <div class="grid grid-cols-3 gap-4">
                        <button onclick="navigateToRotation()" class="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 ${activePage === 'rotation' ? 'bg-blue-50' : ''}">
                            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                                <i class="fas fa-calendar-alt text-blue-600 text-xl"></i>
                            </div>
                            <span class="text-sm font-medium ${activePage === 'rotation' ? 'text-blue-600' : 'text-gray-900'}">轮转安排</span>
                        </button>
                        <button onclick="navigateToActivities()" class="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 ${activePage === 'activities' ? 'bg-green-50' : ''}">
                            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                                <i class="fas fa-chalkboard-teacher text-green-600 text-xl"></i>
                            </div>
                            <span class="text-sm font-medium ${activePage === 'activities' ? 'text-green-600' : 'text-gray-900'}">教学活动</span>
                        </button>
                        <button onclick="navigateToExams()" class="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 ${activePage === 'exams' ? 'bg-purple-50' : ''}">
                            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                                <i class="fas fa-clipboard-check text-purple-600 text-xl"></i>
                            </div>
                            <span class="text-sm font-medium ${activePage === 'exams' ? 'text-purple-600' : 'text-gray-900'}">考核</span>
                        </button>
                        <button onclick="navigateToCommunication()" class="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 ${activePage === 'communication' ? 'bg-orange-50' : ''}">
                            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-2">
                                <i class="fas fa-comments text-orange-600 text-xl"></i>
                            </div>
                            <span class="text-sm font-medium ${activePage === 'communication' ? 'text-orange-600' : 'text-gray-900'}">交流记录</span>
                        </button>
                        <button onclick="navigateToSettings()" class="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 ${activePage === 'settings' ? 'bg-gray-50' : ''}">
                            <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                                <i class="fas fa-cog text-gray-600 text-xl"></i>
                            </div>
                            <span class="text-sm font-medium ${activePage === 'settings' ? 'text-gray-600' : 'text-gray-900'}">设置</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}

// 导航函数
function navigateToHome() {
    // 判断当前路径，决定跳转路径
    const currentPath = window.location.pathname;
    if (currentPath.includes('/pages/')) {
        window.location.href = '../student-app/index.html';
    } else {
        window.location.href = 'index.html';
    }
}

function navigateToMessages() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/pages/')) {
        window.location.href = '../student-app/messages.html';
    } else {
        window.location.href = 'messages.html';
    }
}

function navigateToProfile() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/pages/')) {
        window.location.href = '../student-app/profile.html';
    } else {
        window.location.href = 'profile.html';
    }
}

function navigateToRotation() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/student-app/')) {
        window.location.href = '../pages/rotation.html';
    } else {
        window.location.href = 'rotation.html';
    }
}

function navigateToActivities() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/student-app/')) {
        window.location.href = '../pages/activities.html';
    } else {
        window.location.href = 'activities.html';
    }
}

function navigateToExams() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/student-app/')) {
        window.location.href = '../pages/exams.html';
    } else {
        window.location.href = 'exams.html';
    }
}

function navigateToCommunication() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/student-app/')) {
        window.location.href = '../pages/communication.html';
    } else {
        window.location.href = 'communication.html';
    }
}

function navigateToSettings() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/student-app/')) {
        window.location.href = '../pages/settings.html';
    } else {
        window.location.href = 'settings.html';
    }
}

// 更多菜单功能
function showMoreMenu() {
    document.getElementById('moreMenu').classList.remove('hidden');
}

function hideMoreMenu() {
    document.getElementById('moreMenu').classList.add('hidden');
}

// 初始化底部导航
function initBottomNav(activePage = '') {
    // 点击更多菜单背景关闭
    document.addEventListener('DOMContentLoaded', function() {
        const moreMenu = document.getElementById('moreMenu');
        if (moreMenu) {
            moreMenu.addEventListener('click', function(e) {
                if (e.target === this) {
                    hideMoreMenu();
                }
            });
        }
    });
}