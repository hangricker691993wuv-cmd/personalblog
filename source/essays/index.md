---
title: 随笔
date: 2026-03-06 20:00:00
type: "essays"
---

{% raw %}
<style>
/* 强制重置样式 */
.post-body .essays-layout .essay-content {
  margin: 15px 0 20px 0 !important;
  line-height: 1.6 !important;
  font-size: 16px !important;
  word-break: break-word !important;
  overflow-wrap: break-word !important;
  text-align: left !important;
  white-space: normal !important;
  direction: ltr !important;
  writing-mode: horizontal-tb !important;
  display: block !important;
  width: 100% !important;
}

.post-body {
  max-width: none !important;
  padding: 0 !important;
}

.post-content {
  max-width: none !important;
  padding: 20px !important;
}

.essays-layout {
  display: grid;
  grid-template-columns: 250px 1fr 250px;
  gap: 20px;
  margin: 20px 0;
  align-items: start;
  width: 100% !important;
}

@media (max-width: 1000px) {
  .essays-layout {
    grid-template-columns: 1fr;
  }
  
  .essays-sidebar {
    order: 2;
  }
  
  .essays-main {
    order: 1;
  }
}

.essays-main {
  min-width: 0;
  width: 100% !important;
}

.timeline {
  position: relative;
  padding-left: 30px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: rgba(255, 255, 255, 0.2);
}

.timeline-item {
  position: relative;
  margin-bottom: 30px;
  opacity: 1;
  transition: all 0.3s ease;
}

.timeline-dot {
  position: absolute;
  left: -30px;
  top: 20px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  z-index: 1;
}

.essay-card {
  padding: 25px;
  position: relative;
  transition: all 0.3s ease;
}

.essay-icon {
  position: absolute;
  top: -15px;
  left: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  z-index: 1;
}

.essay-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.essay-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bg-orange {
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
}

.bg-blue {
  background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);
}

.bg-pink {
  background: linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%);
}

.bg-green {
  background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
}

.essays-sidebar {
  position: sticky;
  top: 20px;
}

.sidebar-widget {
  margin-bottom: 20px;
  padding: 20px;
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-list li {
  padding: 10px 15px;
  margin-bottom: 5px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-list li:hover {
  background: rgba(255, 255, 255, 0.1);
}

.category-list li.active {
  background: rgba(255, 255, 255, 0.2);
  font-weight: 600;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
}

.tag:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-top: 15px;
}

.stat-item {
  text-align: center;
}

.stat-item strong {
  display: block;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 5px;
}

.stat-item span {
  font-size: 14px;
  opacity: 0.8;
}

.progress-container {
  margin-bottom: 15px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
}

.progress-bar {
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 12px;
  margin-top: 5px;
}

.mt-2 {
  margin-top: 10px;
}

.text-right {
  text-align: right;
}

.float-right {
  float: right;
}

/* 随笔标记样式 */
.essay-mark {
  display: none;
}
</style>

<div class="page-header center-header">
  <h2>🖍️ 随笔</h2>
  <p>记录日常的灵感与感悟</p>
</div>

<div class="essays-layout">
  <aside class="essays-sidebar">
    <div class="glassy-card sidebar-widget">
      <h3>搜索随笔</h3>
      <input type="text" placeholder="输入关键词搜索..." class="glassy-input w-full" />
    </div>

    <div class="glassy-card sidebar-widget">
      <h3>随笔分类</h3>
      <ul class="category-list">
        <li class="active">全部</li>
        <li>技术</li>
        <li>生活</li>
        <li>感悟</li>
        <li>学习</li>
      </ul>
    </div>

    <div class="glassy-card sidebar-widget">
      <h3>热门标签</h3>
      <div class="tag-cloud">
        <span class="tag">编程</span>
        <span class="tag">技术分享</span>
        <span class="tag">算法</span>
        <span class="tag">学习</span>
        <span class="tag">阅读</span>
        <span class="tag">感悟</span>
        <span class="tag">生活</span>
      </div>
    </div>
  </aside>

  <div class="essays-main">
    <div class="timeline" id="essays-container">
      <!-- 随笔内容将通过JavaScript动态生成 -->
    </div>

    <script>
      // 从页面内容中提取随笔数据
      function extractEssaysData() {
        const essayMarks = document.querySelectorAll('.essay-mark');
        const essays = [];
        
        essayMarks.forEach((mark, index) => {
          const content = mark.getAttribute('data-content');
          const date = mark.getAttribute('data-date');
          const category = mark.getAttribute('data-category');
          const tags = mark.getAttribute('data-tags').split(',');
          const emoji = mark.getAttribute('data-emoji');
          const color = mark.getAttribute('data-color');
          
          if (content) {
            essays.push({
              id: index + 1,
              content: content,
              date: date,
              category: category,
              tags: tags,
              emoji: emoji,
              color: color
            });
          }
        });
        
        return essays;
      }

      // 渲染随笔内容
      function renderEssays(essays) {
        const container = document.getElementById('essays-container');
        container.innerHTML = '';

        essays.forEach(essay => {
          const timelineItem = document.createElement('div');
          timelineItem.className = 'timeline-item';
          timelineItem.dataset.category = essay.category;

          timelineItem.innerHTML = `
            <div class="timeline-dot bg-${essay.color}"></div>
            <div class="glassy-card essay-card">
              <div class="essay-icon">${essay.emoji}</div>
              <p class="essay-content">${essay.content}</p>
              <div class="essay-meta">
                <span class="date">${essay.date}</span>
                <span class="tag-badge float-right">${essay.category}</span>
              </div>
              <div class="essay-tags">
                ${essay.tags.map(tag => `<span class="tag-badge small">${tag}</span>`).join('')}
              </div>
            </div>
          `;

          container.appendChild(timelineItem);
        });

        // 重新绑定事件
        bindEvents();
        
        // 更新统计信息
        updateStats(essays);
      }

      // 更新统计信息
      function updateStats(essays) {
        const totalEssays = essays.length;
        const techCount = essays.filter(e => e.category === '技术').length;
        const lifeCount = essays.filter(e => e.category === '生活').length;
        const感悟Count = essays.filter(e => e.category === '感悟').length;
        const studyCount = essays.filter(e => e.category === '学习').length;
        
        // 收集所有标签
        const allTags = new Set();
        essays.forEach(e => e.tags.forEach(tag => allTags.add(tag)));
        const totalTags = allTags.size;
        
        // 更新统计数据
        document.querySelector('.stat-item:nth-child(1) strong').textContent = totalEssays;
        document.querySelector('.stat-item:nth-child(2) strong').textContent = techCount;
        document.querySelector('.stat-item:nth-child(3) strong').textContent = lifeCount;
        document.querySelector('.stat-item:nth-child(4) strong').textContent = totalTags;
      }

      // 绑定事件
      function bindEvents() {
        const categoryItems = document.querySelectorAll('.category-list li');
        const timelineItems = document.querySelectorAll('.timeline-item');

        categoryItems.forEach(item => {
          item.addEventListener('click', function() {
            categoryItems.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');

            const category = this.textContent.trim();

            timelineItems.forEach(timelineItem => {
              if (category === '全部' || timelineItem.dataset.category === category) {
                timelineItem.style.display = 'block';
                timelineItem.style.opacity = '0';
                setTimeout(() => {
                  timelineItem.style.transition = 'opacity 0.5s ease';
                  timelineItem.style.opacity = '1';
                }, 10);
              } else {
                timelineItem.style.display = 'none';
              }
            });
          });
        });

        const searchInput = document.querySelector('input[placeholder="输入关键词搜索..."]');
        searchInput.addEventListener('input', function() {
          const searchTerm = this.value.toLowerCase();

          timelineItems.forEach(timelineItem => {
            const content = timelineItem.textContent.toLowerCase();
            if (content.includes(searchTerm)) {
              timelineItem.style.display = 'block';
            } else {
              timelineItem.style.display = 'none';
            }
          });
        });

        const tags = document.querySelectorAll('.tag-cloud .tag');
        tags.forEach(tag => {
          tag.addEventListener('click', function() {
            const tagText = this.textContent.trim();
            searchInput.value = tagText;
            const event = new Event('input');
            searchInput.dispatchEvent(event);
          });
        });

        const essayCards = document.querySelectorAll('.essay-card');
        essayCards.forEach(card => {
          card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 12px 40px 0 rgba(31, 38, 135, 0.45)';
          });
          card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
          });
        });
      }

      // 初始化
      document.addEventListener('DOMContentLoaded', function() {
        const essaysData = extractEssaysData();
        renderEssays(essaysData);
      });
    </script>
  </div>

  <aside class="essays-sidebar right-sidebar">
    <div class="glassy-card sidebar-widget text-center">
      <h3>随笔统计</h3>
      <div class="stats-grid">
        <div class="stat-item">
          <strong>0</strong>
          <span>总随笔数</span>
        </div>
        <div class="stat-item">
          <strong>0</strong>
          <span>技术分类</span>
        </div>
        <div class="stat-item">
          <strong>0</strong>
          <span>生活分类</span>
        </div>
        <div class="stat-item">
          <strong>0</strong>
          <span>总标签数</span>
        </div>
      </div>
    </div>

    <div class="glassy-card sidebar-widget">
      <h3>阅读进度</h3>
      <div class="progress-container">
        <div class="progress-label"><span>本月阅读</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width: 65%; background: linear-gradient(90deg, #11998e, #38ef7d);"></div></div>
        <div class="progress-text text-right">65%</div>
      </div>
      <div class="progress-container mt-2">
        <div class="progress-label"><span>年度目标</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width: 15%; background: linear-gradient(90deg, #667eea, #764ba2);"></div></div>
        <div class="progress-text text-right">15%</div>
      </div>
    </div>
  </aside>
</div>

{% endraw %}

<!-- 随笔内容 -->
<!-- 格式：<div class="essay-mark" data-content="内容" data-date="日期" data-category="分类" data-tags="标签1,标签2" data-emoji="表情" data-color="颜色"></div> -->

<div class="essay-mark" data-content="今天阳光很好，在窗边写了一下午代码，感觉特别充实。调试了一个困扰了很久的bug，终于解决了！" data-date="2026年3月1日" data-category="技术" data-tags="编程,技术分享" data-emoji="😊" data-color="orange"></div>

<div class="essay-mark" data-content="学习了一个新的算法——动态规划。从最简单的斐波那契数列开始，一步步理解状态转移方程的设计思路。" data-date="2026年3月2日" data-category="学习" data-tags="算法,学习" data-emoji="🤓" data-color="blue"></div>

<div class="essay-mark" data-content="读完了《代码整洁之道》，书中提到的\"好的代码应该像散文一样易读\"让我印象深刻。" data-date="2026年2月28日" data-category="感悟" data-tags="阅读,感悟" data-emoji="📚" data-color="pink"></div>

<div class="essay-mark" data-content="周末去公园散步，看到满树的樱花，心情特别好。有时候适当的放松能让工作效率更高。" data-date="2026年2月26日" data-category="生活" data-tags="生活,放松" data-emoji="🌱" data-color="green"></div>

<div class="essay-mark" data-content="最近开始学习Vue 3，Composition API真的很强大，让代码结构更清晰，逻辑更易于复用。" data-date="2026年2月25日" data-category="技术" data-tags="Vue,前端" data-emoji="💻" data-color="orange"></div>

<div class="essay-mark" data-content="参加了一个关于人工智能的线上讲座，了解了很多前沿技术，感觉自己还有很多要学习的东西。" data-date="2026年2月24日" data-category="学习" data-tags="AI,学习" data-emoji="🎓" data-color="blue"></div>