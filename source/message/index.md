---
title: 留言
date: 2026-03-06 20:00:00
type: "message"
---

<style>
.comments-container {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
}

.comments-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.comments-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.5rem;
  font-weight: 600;
}

.comments-title svg {
  width: 24px;
  height: 24px;
}

.comment-system-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(171, 29, 29, 0.1);
  padding: 8px 12px;
  border-radius: 20px;
  border: 1px solid var(--glass-border);
}

.toggle-btn {
  padding: 4px 12px;
  border-radius: 16px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.toggle-btn.active {
  background: var(--accent);
  color: #000;
  font-weight: 600;
}

.policy-banner {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 15px 20px;
  margin-bottom: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.policy-text {
  font-size: 0.95rem;
  color: var(--text-muted);
}

/* Waline Comment System Container */
.comment-systems {
  margin-top: 10px;
  min-height: 400px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  width: 100%;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

#waline_thread {
  width: 100%;
  min-height: 300px;
  max-width: 660px;
  margin: 0 auto;
}

/* ===== Waline v3 Dark Theme Overrides ===== */

/* Panel / card background */
#waline_thread .wl-panel {
  background: rgba(255, 255, 255, 0.08) !important;
  border: 1px solid var(--glass-border, rgba(255,255,255,0.12)) !important;
  border-radius: 12px !important;
}

/* Header input fields (nick, mail, link) */
#waline_thread .wl-header input,
#waline_thread .wl-header .wl-header-item input {
  background: rgba(179, 33, 33, 0.12) !important;
  color: #000000 !important;
  border-bottom-color: rgba(255, 255, 255, 0.25) !important;
  font-weight: 600 !important;

}

/* 昵称、邮箱、网址输入框标签 */
#waline_thread .wl-header label,
#waline_thread .wl-header .wl-header-item label {
  color: #000000 !important;
  font-weight: 600 !important;
  text-shadow: none !important;
}

/* Editor / textarea area */
#waline_thread .wl-editor,
#waline_thread .wl-editor .wl-editor-wrap,
#waline_thread .wl-input {
  background: rgba(255, 255, 255, 0.12) !important;
  color: #000000 !important;
  border-radius: 8px !important;
}

/* Fix contenteditable text color */
#waline_thread .wl-editor [contenteditable="true"],
#waline_thread .wl-editor .wl-editor-wrap [contenteditable],
#waline_thread [contenteditable] {
  color: #b92323ff !important;
  caret-color: var(--accent, #00e5ff) !important;
}

/* Placeholder text */
#waline_thread .wl-editor [contenteditable="true"]:empty::before,
#waline_thread .wl-editor .wl-editor-wrap [contenteditable]:empty::before {
  color: rgba(0, 0, 0, 0.5) !important;
}

/* Logged-in user info panel */
#waline_thread .wl-login-info {
  position: relative !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  width: 70px !important;
  max-width: 70px !important;
  min-width: 70px !important;
  min-height: 80px !important;
  flex-shrink: 0 !important;
  padding: 0 !important;
  gap: 8px !important;
  overflow: visible !important;
  margin: 0 !important;
}

/* Avatar container fix */
#waline_thread .wl-login-info .wl-avatar {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 !important;
  padding: 0 !important;
  position: relative !important;
  width: 40px !important;
  height: 40px !important;
}

/* Logout (x) button */
#waline_thread .wl-login-info .wl-logout-btn {
  position: absolute !important;
  top: 0 !important;
  right: 0 !important;
  width: 18px !important;
  height: 18px !important;
  font-size: 12px !important;
  line-height: 18px !important;
  padding: 0 !important;
  border-radius: 50% !important;
  cursor: pointer !important;
  z-index: 2 !important;
}

/* Avatar link & image */
#waline_thread .wl-login-info .wl-login-nick {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  text-decoration: none !important;
  margin: 0 !important;
  padding: 0 !important;
  position: relative !important;
}

#waline_thread .wl-login-info img {
  width: 40px !important;
  height: 40px !important;
  max-width: 40px !important;
  max-height: 40px !important;
  border-radius: 50% !important;
  object-fit: cover !important;
  flex-shrink: 0 !important;
  display: block !important;
  margin: 0 auto !important;
  position: relative !important;
  z-index: 1 !important;
}

/* Nickname text */
#waline_thread .wl-login-info .wl-login-nick:last-child {
  color: #b8e6ff !important;
  font-size: 0.7rem !important;
  max-width: 68px !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
  text-align: center !important;
  display: block !important;
}

/* Action buttons */
#waline_thread .wl-btn {
  background: var(--accent, #00e5ff) !important;
  color: #000 !important;
  border: none !important;
  border-radius: 8px !important;
  transition: all 0.3s ease !important;
}

#waline_thread .wl-btn:hover {
  opacity: 0.85 !important;
  transform: translateY(-1px) !important;
}

/* Waline footer / powered-by */
#waline_thread .wl-power {
  color: rgba(244, 235, 235, 1) !important;
}
  
#waline_thread .wl-power a {
  color: var(--accent, #00e5ff) !important;
}

/* Comment cards */
#waline_thread .wl-card {
  border-bottom-color: var(--glass-border, rgba(255,255,255,0.15)) !important;
}

#waline_thread .wl-card .wl-nick {
  color: #000000 !important;
}

#waline_thread .wl-card .wl-content {
  color: #000000 !important;

}

#waline_thread .wl-card .wl-content * {
  margin: 0 !important;
  padding: 0 !important;
  line-height: 1.5 !important;
  padding-right: 5px !important;
  color: #37c04eff !important;
}

#waline_thread .wl-card .wl-content p {
  display: flex !important;
  align-items: center !important;
  flex-wrap: wrap !important;

}

#waline_thread .wl-card .wl-content p * {
  display: inline !important;
  vertical-align: middle !important;
  line-height: 1 !important;

}

#waline_thread .wl-card .wl-content .wl-at {
  display: inline !important;
  margin-right: 12px !important;
  vertical-align: middle !important;
  line-height: 1 !important;
}

#waline_thread .wl-card .wl-content .wl-at + * {
  display: inline !important;
  vertical-align: middle !important;
  line-height: 1 !important;
  color: #000000 !important;
  font-weight: 500 !important;
}

/* 评论时间颜色 */
#waline_thread .wl-card .wl-meta {
  color: #000000 !important;
  font-weight: 500 !important;
  opacity: 1 !important;
}

#waline_thread .wl-card .wl-meta * {
  color: #000000 !important;
  font-weight: 500 !important;
  opacity: 1 !important;
}

#waline_thread .wl-card .wl-meta time,
#waline_thread .wl-card .wl-meta .wl-time,
#waline_thread .wl-card .wl-meta span,
#waline_thread .wl-card .wl-meta .wl-date {
  color: #000000 !important;
  background: transparent !important;
  font-weight: 500 !important;
  opacity: 1 !important;
  text-shadow: none !important;
}

/* Remove black background from browser and OS info */
#waline_thread .wl-card .wl-meta span[class*="browser"],
#waline_thread .wl-card .wl-meta span[class*="os"] {
  background: transparent !important;
  color: #000000 !important;
  font-weight: 500 !important;
  opacity: 1 !important;
}

/* 确保时间颜色不被其他样式覆盖 */
#waline_thread .wl-card .wl-meta > * {
  color: #000000 !important;
  font-weight: 500 !important;
  opacity: 1 !important;
}

/* Sort tabs */
#waline_thread .wl-sort li {
  color: #000000 !important;
}

#waline_thread .wl-sort .active {
  color: #000000 !important;
  font-weight: 600 !important;
}

/* Count header */
#waline_thread .wl-count {
  color: #000000 !important;
  font-weight: 600 !important;
}

/* Like and reply icons */
#waline_thread .wl-action button {
  color: #000000 !important;
}

/* Like icon when liked */
#waline_thread .wl-action button.wl-like-btn.active {
  color: #000000 !important;
}

/* Reply icon */
#waline_thread .wl-action button.wl-reply-btn {
  color: #000000 !important;
}

/* Empty message */
#waline_thread .wl-empty {
  color: #a0b4c8 !important;
}

/* ===== Custom Toast Notification ===== */
.custom-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 99999;
  padding: 14px 24px;
  border-radius: 12px;
  background: rgba(20, 20, 40, 0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 229, 255, 0.3);
  color: #f0f0f0;
  font-size: 0.95rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 12px rgba(0, 229, 255, 0.15);
  animation: toastSlideIn 0.35s ease-out;
  max-width: 360px;
  word-break: break-word;
}

.custom-toast.toast-out {
  animation: toastSlideOut 0.3s ease-in forwards;
}

@keyframes toastSlideIn {
  from { transform: translateX(120%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes toastSlideOut {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(120%); opacity: 0; }
}

/* Scrollbar inside waline */
#waline_thread ::-webkit-scrollbar {
  width: 6px;
}

#waline_thread ::-webkit-scrollbar-track {
  background: transparent;
}

#waline_thread ::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 3px;
}

@media (max-width: 768px) {
  .comments-container {
    padding: 10px;
  }
  
  .comments-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .comment-systems {
    padding: 12px;
  }
}
</style>

<!-- Waline v3 CSS -->
<link rel="stylesheet" href="https://unpkg.com/@waline/client@v3/dist/waline.css" />

<div class="comments-container">
  <!-- Comments Header -->
  <div class="comments-header">
    <div class="comments-title">
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"></path>
      </svg>
      Comments
    </div>
    <div class="comment-system-toggle">
      <button class="toggle-btn active">Waline</button>
    </div>
  </div>

  <!-- Policy Banner -->
  <div class="policy-banner">
    <div class="policy-text">
      Lave's Cabin 评论政策<br>
      大家在评论区请友善交流哦 ^(๑•ᴗ•๑)^o，还有禁止广告刷屏！
    </div>
  </div>

  <!-- Waline Comment System -->
  <div class="comment-systems">
    <div id="waline_thread" class="comment-system"></div>
  </div>
</div>

<!-- Waline v3 Script -->
<script type="module">
  import { init } from 'https://unpkg.com/@waline/client@v3/dist/waline.js';

  init({
    el: '#waline_thread',
    serverURL: 'https://my-personal-demo-waline.vercel.app/',
    placeholder: '写下你的评论...',
    avatar: 'mp',
    pageSize: 10,
    lang: 'zh-CN',
    dark: false,
    requiredMeta: ['nick', 'mail'],
    emoji: [
      'https://unpkg.com/@waline/emojis@1.2.0/weibo',
      'https://unpkg.com/@waline/emojis@1.2.0/bilibili',
    ],
    locale: {
      placeholder: '欢迎留言~ ᕕ( ᐛ )ᕗ',
    },
  });

  // Override window.alert with a custom toast notification
  window.alert = function(msg) {
    const existing = document.querySelector('.custom-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('animationend', () => toast.remove());
    }, 3000);
  };

  // 强制修改评论时间颜色为黑色
  function updateCommentTimeColor() {
    const timeElements = document.querySelectorAll('#waline_thread .wl-meta, #waline_thread .wl-meta *');
    timeElements.forEach(element => {
      element.style.color = '#000000';
      element.style.fontWeight = '500';
      element.style.opacity = '1';
      element.style.textShadow = 'none';
    });
  }

  // 初始加载时更新
  setTimeout(updateCommentTimeColor, 1000);

  // 监听评论加载完成事件
  document.addEventListener('DOMContentLoaded', function() {
    const observer = new MutationObserver(updateCommentTimeColor);
    observer.observe(document.getElementById('waline_thread'), {
      childList: true,
      subtree: true
    });
  });
</script>
