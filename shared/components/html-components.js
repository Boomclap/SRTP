// HTML组件生成器
const HTMLComponents = {
  // 生成iOS状态栏
  statusBar: function() {
    return `
      <div class="status-bar">
        <span class="status-bar-time">9:41</span>
        <div class="status-bar-indicators">
          <i class="fas fa-signal"></i>
          <i class="fas fa-wifi"></i>
          <i class="fas fa-battery-three-quarters"></i>
        </div>
      </div>
    `;
  },

  // 生成底部导航
  bottomNav: function(items, activeIndex = 0, theme = 'student') {
    const navItems = items.map((item, index) => `
      <button class="bottom-nav-item ${index === activeIndex ? 'active' : ''}" 
              onclick="switchTab(${index})">
        <i class="bottom-nav-icon ${item.icon}"></i>
        <span class="bottom-nav-label">${item.label}</span>
      </button>
    `).join('');

    return `
      <nav class="bottom-nav theme-${theme}">
        <div class="bottom-nav-container">
          ${navItems}
        </div>
      </nav>
    `;
  },

  // 生成卡片组件
  card: function(options = {}) {
    const { title, content, status, footer, className = '' } = options;
    
    const statusBadge = status ? `
      <span class="badge ${CommonUtils.getStatusBadgeClass(status)}">
        ${CommonUtils.getStatusText(status)}
      </span>
    ` : '';

    const cardFooter = footer ? `
      <div class="card-footer">
        ${footer}
      </div>
    ` : '';

    return `
      <div class="card ${className}">
        ${title ? `
          <div class="card-header">
            <h3 class="card-title">${title}</h3>
            ${statusBadge}
          </div>
        ` : ''}
        <div class="card-content">
          ${content}
        </div>
        ${cardFooter}
      </div>
    `;
  },

  // 生成进度条
  progressBar: function(percentage, size = 'md', showText = true) {
    const progressText = showText ? `
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm text-gray-600">进度</span>
        <span class="text-sm font-medium">${percentage}%</span>
      </div>
    ` : '';

    return `
      <div>
        ${progressText}
        <div class="progress progress-${size}">
          <div class="progress-bar" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
  },

  // 生成通知消息
  notification: function(notification) {
    const isUnread = !notification.isRead;
    const unreadBadge = isUnread ? '<div class="notification-badge"></div>' : '';

    return `
      <div class="notification ${isUnread ? 'unread' : ''}" onclick="markAsRead('${notification.id}')">
        <div class="notification-header">
          <div class="notification-icon primary">
            <i class="fas fa-bell"></i>
          </div>
          <div class="notification-content">
            <p class="notification-title">${notification.title}</p>
            <p class="notification-message">${notification.message}</p>
            <p class="notification-time">${CommonUtils.formatDate(notification.createdAt, 'MM月DD日')} ${CommonUtils.formatTime(notification.createdAt)}</p>
          </div>
          ${unreadBadge}
        </div>
      </div>
    `;
  },

  // 生成按钮
  button: function(options = {}) {
    const { 
      text, 
      type = 'primary', 
      size = 'md', 
      icon = '', 
      onclick = '', 
      disabled = false,
      className = ''
    } = options;

    const iconHtml = icon ? `<i class="${icon}"></i>` : '';
    const disabledAttr = disabled ? 'disabled' : '';
    const onclickAttr = onclick ? `onclick="${onclick}"` : '';

    return `
      <button class="btn btn-${type} btn-${size} ${className}" 
              ${onclickAttr} ${disabledAttr}>
        ${iconHtml}
        ${text}
      </button>
    `;
  },

  // 生成表单输入框
  formInput: function(options = {}) {
    const {
      label,
      type = 'text',
      name,
      value = '',
      placeholder = '',
      required = false,
      className = ''
    } = options;

    const requiredAttr = required ? 'required' : '';
    const labelHtml = label ? `
      <label class="form-label" for="${name}">${label}</label>
    ` : '';

    return `
      <div class="form-group">
        ${labelHtml}
        <input type="${type}" 
               id="${name}" 
               name="${name}" 
               class="form-input ${className}"
               value="${value}"
               placeholder="${placeholder}"
               ${requiredAttr}>
      </div>
    `;
  },

  // 生成用户头像
  userAvatar: function(user, size = 'md') {
    const sizeClasses = {
      'sm': 'w-8 h-8',
      'md': 'w-12 h-12', 
      'lg': 'w-16 h-16',
      'xl': 'w-20 h-20'
    };

    const sizeClass = sizeClasses[size] || sizeClasses.md;
    const initials = user.name ? user.name.substring(0, 2) : '用户';

    return `
      <div class="flex items-center space-x-3">
        <div class="${sizeClass} bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-medium">
          ${user.avatar ? `
            <img src="${user.avatar}" alt="${user.name}" class="w-full h-full rounded-full object-cover">
          ` : initials}
        </div>
        <div>
          <p class="font-medium text-gray-900">${user.name}</p>
          <p class="text-sm text-gray-500">${user.department || ''}</p>
        </div>
      </div>
    `;
  },

  // 生成统计卡片
  statCard: function(options = {}) {
    const { title, value, unit = '', icon = '', trend = '', color = 'blue' } = options;

    const trendHtml = trend ? `
      <div class="flex items-center mt-2">
        <i class="fas fa-arrow-${trend.startsWith('+') ? 'up' : 'down'} text-xs mr-1"></i>
        <span class="text-xs">${trend}</span>
      </div>
    ` : '';

    return `
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 mb-1">${title}</p>
            <p class="text-2xl font-bold text-${color}-600">${value}<span class="text-sm font-normal ml-1">${unit}</span></p>
            ${trendHtml}
          </div>
          ${icon ? `
            <div class="w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center">
              <i class="${icon} text-${color}-600 text-xl"></i>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  },

  // 生成空状态
  emptyState: function(options = {}) {
    const { 
      icon = 'fas fa-inbox', 
      title = '暂无数据', 
      description = '', 
      actionText = '', 
      actionOnclick = '' 
    } = options;

    const actionButton = actionText ? `
      <button class="btn btn-primary mt-4" onclick="${actionOnclick}">
        ${actionText}
      </button>
    ` : '';

    return `
      <div class="text-center py-12">
        <i class="${icon} text-4xl text-gray-400 mb-4"></i>
        <h3 class="text-lg font-medium text-gray-900 mb-2">${title}</h3>
        ${description ? `<p class="text-gray-500 mb-4">${description}</p>` : ''}
        ${actionButton}
      </div>
    `;
  }
};

// 导出组件
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HTMLComponents;
} else {
  window.HTMLComponents = HTMLComponents;
}