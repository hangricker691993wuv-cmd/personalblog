---
title: 关于
date: 2026-03-06 20:00:00
type: about
---

<style>
/* 全局布局 */
.about-page-container {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 40px;
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

/* 左侧内容 - 独立卡片 */
.about-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.announcement-section,
.moment-section,
.profile-section {
  padding: 20px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.announcement-section {
  text-align: center;
}

.moment-section {
  text-align: center;
}

.profile-section {
  position: sticky;
  top: 100px;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 15px;
  color: var(--text-main);
}

.announcement-text,
.moment-text {
  font-size: 1rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.moment-text {
  margin-bottom: 20px;
}

/* 导航链接 */
.about-nav-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-main);
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: 0.9rem;
}

.nav-item:hover {
  color: var(--accent);
}

/* 个人信息卡片 */
.profile-card {
  width: 100%;
  text-align: center;
}

.tab-bar {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 10px;
}

.tab {
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.3s ease;
  font-size: 0.9rem;
}

.tab.active {
  color: var(--accent);
  font-weight: 600;
}

.profile-info {
  text-align: center;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 15px;
  border: 2px solid var(--accent);
  box-shadow: 0 0 15px rgba(0, 229, 255, 0.3);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 8px;
}

.subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 20px;
}

/* 统计数据 */
.stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 3px;
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: var(--text-muted);
}

/* 社交链接 */
.social-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-main);
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: 0.9rem;
}

.social-link:hover {
  color: var(--accent);
}

/* 右侧内容 - 玻璃卡片 */
.about-right {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.content-card {
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow: var(--glass-shadow);
  padding: 30px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  width: 100%;
}

.content-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px 0 rgba(31, 38, 135, 0.45);
}

.content-card .section-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 30px;
  text-align: center;
}

.content-section {
  margin-bottom: 30px;
}

.content-section h3 {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-main);
  margin-bottom: 15px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--glass-border);
}

/* 信息列表 */
.info-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-list li {
  display: flex;
  align-items: center;
  gap: 12px;
}

.info-list li strong {
  width: 70px;
  color: var(--text-main);
  font-weight: 600;
}

.info-list li span {
  color: var(--text-muted);
  flex-grow: 1;
}

/* 段落文本 */
.content-section p {
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 15px;
}

/* 兴趣标签 */
.interests-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.interest-tag {
  background: rgba(255, 255, 255, 0.1);
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 0.85rem;
  color: var(--text-main);
  border: 1px solid var(--glass-border);
  transition: all 0.3s ease;
}

.interest-tag:hover {
  background: var(--accent);
  color: #000;
  transform: translateY(-2px);
}

/* 技能部分 */
.skills-section {
  margin-bottom: 25px;
}

.skills-section h4 {
  font-size: 1rem;
  color: var(--text-main);
  margin-bottom: 15px;
}

.skill-bar {
  margin-bottom: 15px;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.skill-name {
  color: var(--text-main);
  font-size: 0.9rem;
}

.skill-percent {
  color: var(--accent);
  font-weight: 600;
  font-size: 0.85rem;
}

.skill-progress {
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--glass-border);
}

.skill-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #00b8d4);
  border-radius: 3px;
  transition: width 1s ease-in-out;
  box-shadow: 0 0 8px rgba(0, 229, 255, 0.5);
}

/* 博客统计 */
.blog-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin-top: 15px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 80px;
}

/* 响应式设计 */
@media (max-width: 992px) {
  .about-page-container {
    grid-template-columns: 1fr;
  }
  
  .profile-section {
    position: static;
  }
  
  .blog-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .about-page-container {
    padding: 10px;
  }
  
  .announcement-section,
  .moment-section,
  .profile-section {
    padding: 15px;
  }
  
  .content-card {
    padding: 20px;
  }
  
  .stats {
    flex-direction: column;
    gap: 10px;
  }
  
  .stat-item {
    padding: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .stat-item:last-child {
    border-bottom: none;
  }
  
  .blog-stats {
    grid-template-columns: 1fr;
  }
}
</style>

{% raw %}
<div class="about-page-container">
<!-- 左侧内容区域 - 玻璃卡片外 -->
<div class="about-left">
<!-- 小窝公告栏 -->
<div class="announcement-section">
  <h3 class="section-title">公告栏</h3>
  <p class="announcement-text">天行健，君子以自强不息</p>
</div>

<!-- 片刻 -->
<div class="moment-section">
  <h3 class="section-title">片刻</h3>
  <p class="moment-text">欲买桂花同载酒，终不似，少年游</p>
  
  <!-- 导航链接 -->
  <div class="about-nav-links">
    <a href="/" class="nav-item">
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
      首页
    </a>
    <a href="/archives" class="nav-item">
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
      文章
    </a>
    <a href="/message" class="nav-item">
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
      说说
    </a>
    <a href="/essays" class="nav-item">
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
      随笔
    </a>
  </div>
</div>

<!-- 个人资料板块 -->
<div class="profile-section">
  <div class="glassy-card profile-card">
    <div class="profile-header">
      <div class="profile-avatar">
        <img src="/images/avatar.jpg" alt="Profile Avatar" />
      </div>
      <h3 class="profile-name">Sleepy Ailurus</h3>
      <p class="profile-tags">技术、编程、笔记、独立开发...</p>
      <p class="profile-languages">Life is Fucking Move!</p>
    </div>
    <div class="profile-stats">
      <div class="stat-item">
        <span class="stat-label">文章</span>
        <span class="stat-value" id="sidebar-post-count"></span>
      </div>
      <div class="stat-item">
        <span class="stat-label">分类</span>
        <span class="stat-value" id="sidebar-category-count"></span>
      </div>
      <div class="stat-item">
        <span class="stat-label">标签</span>
        <span class="stat-value" id="sidebar-tag-count"></span>
      </div>
    </div>
    <a href="https://github.com/hangricker691993wuv-cmd/personalblog#" class="follow-btn" target="_blank">关注我！</a>
    <div class="social-icons">
      <a href="https://github.com/hangricker691993wuv-cmd/blog" target="_blank" class="social-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      </a>
      <a href="#" class="social-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      </a>
      <a href="#" class="social-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      </a>
      <a href="#" class="social-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
      </a>
      <a href="#" class="social-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      </a>
    </div>
  </div>
</div>
</div>

<!-- 右侧内容区域 - 玻璃卡片内 -->
<div class="about-right">
  <div class="content-card">
    <h2 class="section-title">关于我</h2>
    

    
    <div class="content-section">
      <h3>关于这个博客</h3>
      <p>这个博客是我分享笔记、技术、编程和生活的地方。我创建这个博客是为了记录我的学习 journey，并与志同道合的人建立联系。</p>
    </div>
    
    <div class="content-section">
      <h3>我的 journey</h3>
      <p>我热衷于创建美观、功能强大且用户友好的Web应用程序。</p>
    </div>
    
    <div class="content-section">
      <h3>兴趣</h3>
      <div class="interests-grid">
        <span class="interest-tag">Web开发</span>
        <span class="interest-tag">移动应用开发</span>
        <span class="interest-tag">Java</span>
        <span class="interest-tag">阅读</span>
        <span class="interest-tag">旅行</span>
        <span class="interest-tag">游戏</span>
      </div>
    </div>
    
    <div class="content-section">
      <h3>技术技能</h3>
      
      <div class="skills-section">
        <h4>前端</h4>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">HTML/CSS</span>
            <span class="skill-percent">75%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 95%"></div>
          </div>
        </div>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">JavaScript</span>
            <span class="skill-percent">90%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 90%"></div>
          </div>
        </div>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">React</span>
            <span class="skill-percent">50%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 85%"></div>
          </div>
        </div>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">Vue</span>
            <span class="skill-percent">80%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 80%"></div>
          </div>
        </div>
      </div>
      
      <div class="skills-section">
        <h4>后端</h4>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">Node.js</span>
            <span class="skill-percent">55%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 85%"></div>
          </div>
        </div>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">Java</span>
            <span class="skill-percent">70%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 80%"></div>
          </div>
        </div>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">Mysql</span>
            <span class="skill-percent">65%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 75%"></div>
          </div>
        </div>
        <div class="skill-bar">
          <div class="skill-info">
            <span class="skill-name">Redis</span>
            <span class="skill-percent">70%</span>
          </div>
          <div class="skill-progress">
            <div class="skill-fill" style="width: 70%"></div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="content-section">
      <h3>博客统计</h3>
      <div class="blog-stats">
        <div class="stat-item">
          <span class="stat-value" id="post-count"></span>
          <span class="stat-label">文章</span>
        </div>
        <div class="stat-item">
          <span class="stat-value" id="essay-count"></span>
          <span class="stat-label">随笔</span>
        </div>
        <div class="stat-item">
          <span class="stat-value" id="blog-age"></span>
          <span class="stat-label">运行时间</span>
        </div>
      </div>
    </div>

<script>
  // 页面加载时计算
  window.onload = function() {
    // 计算博客运行时间
    calculateBlogAge();
    
    // 模拟获取文章、分类、标签和随笔数量
    // 实际项目中，这些值应该从后端或全局变量获取
    const postCount = 50; // 模拟文章数量
    const categoryCount = 20; // 模拟分类数量
    const tagCount = 30; // 模拟标签数量
    const essayCount = 20; // 模拟随笔数量
    
    // 设置右侧博客统计
    document.getElementById('post-count').textContent = postCount + '+';
    document.getElementById('essay-count').textContent = essayCount + '+';
    
    // 设置侧边栏统计
    document.getElementById('sidebar-post-count').textContent = postCount + '+';
    document.getElementById('sidebar-category-count').textContent = categoryCount + '+';
    document.getElementById('sidebar-tag-count').textContent = tagCount + '+';
  };
  
  // 计算博客运行时间
  function calculateBlogAge() {
    // 设置常量：2026年3月1日0点0分0秒
    const startDate = new Date(2026, 2, 1, 0, 0, 0);
    const now = new Date();
    const diffTime = Math.abs(now - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let displayText;
    if (diffDays < 30) {
      displayText = diffDays + '天';
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      displayText = months + '个月';
    } else {
      const years = Math.floor(diffDays / 365);
      displayText = years + '年';
    }
    
    document.getElementById('blog-age').textContent = displayText;
  }
</script>
  </div>
</div>
</div>
{% endraw %}