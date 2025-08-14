// 通用工具函数
const CommonUtils = {
  // 格式化日期
  formatDate: function(dateString, format = 'YYYY-MM-DD') {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    switch(format) {
      case 'YYYY-MM-DD':
        return `${year}-${month}-${day}`;
      case 'MM-DD':
        return `${month}-${day}`;
      case 'YYYY年MM月DD日':
        return `${year}年${month}月${day}日`;
      case 'MM月DD日':
        return `${month}月${day}日`;
      default:
        return `${year}-${month}-${day}`;
    }
  },

  // 格式化时间
  formatTime: function(timeString) {
    return timeString.substring(0, 5); // HH:MM
  },

  // 计算时间差
  getTimeDiff: function(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  },

  // 计算进度百分比
  calculateProgress: function(completed, total) {
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  },

  // 获取状态标签样式
  getStatusBadgeClass: function(status) {
    const statusMap = {
      'completed': 'badge-success',
      'ongoing': 'badge-info', 
      'current': 'badge-info',
      'planned': 'badge-warning',
      'pending': 'badge-warning',
      'approved': 'badge-success',
      'rejected': 'badge-error',
      'cancelled': 'badge-error'
    };
    return statusMap[status] || 'badge-info';
  },

  // 获取状态文本
  getStatusText: function(status) {
    const statusMap = {
      'completed': '已完成',
      'ongoing': '进行中',
      'current': '当前',
      'planned': '计划中',
      'pending': '待审核',
      'approved': '已通过',
      'rejected': '已拒绝',
      'cancelled': '已取消',
      'scheduled': '已安排',
      'open': '开放报名'
    };
    return statusMap[status] || status;
  },

  // 生成随机ID
  generateId: function(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },

  // 截断文本
  truncateText: function(text, maxLength = 50) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  },

  // 验证手机号
  validatePhone: function(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  },

  // 验证邮箱
  validateEmail: function(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // 获取用户角色文本
  getRoleText: function(role) {
    const roleMap = {
      'student': '学员',
      'teacher': '带教老师', 
      'mentor': '导师',
      'admin': '科室管理员'
    };
    return roleMap[role] || role;
  },

  // 获取考试类型文本
  getExamTypeText: function(type) {
    const typeMap = {
      'daily': '日常考核',
      'rotation': '出科考核',
      'annual': '年度考核',
      'mock_practitioner': '执业医师模拟',
      'mock_graduation': '结业考试模拟'
    };
    return typeMap[type] || type;
  },

  // 获取活动类型文本
  getActivityTypeText: function(type) {
    const typeMap = {
      'lecture': '理论讲座',
      'practice': '实践操作',
      'discussion': '病例讨论'
    };
    return typeMap[type] || type;
  },

  // 本地存储操作
  storage: {
    set: function(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.error('Storage set error:', e);
      }
    },
    
    get: function(key) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (e) {
        console.error('Storage get error:', e);
        return null;
      }
    },
    
    remove: function(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        console.error('Storage remove error:', e);
      }
    }
  },

  // 显示提示消息
  showToast: function(message, type = 'info', duration = 3000) {
    // 创建提示元素
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // 添加样式
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      border-radius: 8px;
      color: white;
      font-size: 14px;
      z-index: 9999;
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    // 设置背景色
    const bgColors = {
      'success': '#10B981',
      'error': '#EF4444',
      'warning': '#F59E0B',
      'info': '#3B82F6'
    };
    toast.style.backgroundColor = bgColors[type] || bgColors.info;
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, duration);
  }
};

// 导出工具函数
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CommonUtils;
} else {
  window.CommonUtils = CommonUtils;
}