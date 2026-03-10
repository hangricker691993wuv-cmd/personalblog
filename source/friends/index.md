---
title: 友链
date: 2026-03-06 20:00:00
type: "friends"
---

{% raw %}
<style>
.friends-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin: 20px 0;
}

@media (max-width: 768px) {
  .friends-grid {
    grid-template-columns: 1fr;
  }
}

.friend-card {
  display: flex;
  align-items: center;
  padding: 20px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.friend-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 20px;
  flex-shrink: 0;
}

.friend-info {
  flex: 1;
}

.friend-info h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
  font-weight: 600;
}

.friend-info p {
  margin: 0;
  font-size: 14px;
  line-height: 1.4;
  opacity: 0.9;
}
</style>

<div class="friends-container">
  <div class="page-header center-header">
    <h2>🔗 友情链接</h2>
    <p>志同道合的朋友们</p>
  </div>

  <div class="friends-grid">
    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">🧑‍💻</div>
      <div class="friend-info">
        <h3>小明的博客</h3>
        <p>一个热爱前端的开发者，分享 Vue、React 技术文章</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);">🌱</div>
      <div class="friend-info">
        <h3>代码花园</h3>
        <p>分享编程的快乐，用代码种下一片花园</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #ee0979 0%, #ff6a00 100%);">🏠</div>
      <div class="friend-info">
        <h3>技术驿站</h3>
        <p>全栈技术分享，从前端到后端到运维</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);">☁️</div>
      <div class="friend-info">
        <h3>云端笔记</h3>
        <p>云原生技术探索，Kubernetes 和 Docker 实战</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #fceabb 0%, #f8b500 100%);">🧮</div>
      <div class="friend-info">
        <h3>算法空间</h3>
        <p>LeetCode 题解分享与算法思维训练</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%);">🎨</div>
      <div class="friend-info">
        <h3>设计灵感</h3>
        <p>UI/UX 设计分享，用设计讲故事</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);">📸</div>
      <div class="friend-info">
        <h3>旅行日记</h3>
        <p>记录世界各地的旅行经历和风景</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">🍳</div>
      <div class="friend-info">
        <h3>美食分享</h3>
        <p>分享各种美食 recipes 和烹饪技巧</p>
      </div>
    </a>

    <a href="#" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">🎵</div>
      <div class="friend-info">
        <h3>音乐世界</h3>
        <p>分享音乐推荐和音乐制作技巧</p>
      </div>
    </a>
  </div>

  <div class="glassy-card friend-apply">
    <h3>💌 申请友链</h3>
    
    <h4 style="margin-top: 20px; margin-bottom: 15px;">申请格式</h4>
    <pre style="background: rgba(0, 0, 0, 0.2); padding: 15px; border-radius: 8px; margin: 15px 0;">
名称: Echo 的小窝
介绍: 漂泊于互联网中的小窝
链接: https://www.liveout.cn/
头像: https://www.liveout.cn/wp-content/uploads/2024/09/1.jpg
    </pre>
    
    <h4 style="margin-top: 30px; margin-bottom: 15px;">博客要求</h4>
    <ul style="margin: 20px 0; padding-left: 20px;">
      <li>添加本站点到友链</li>
      <li>博客存在一定优质文章（不是纯灌水就行了，也可以是生活学习啥的）</li>
      <li>建站超过 1 个月 / 文章数超 10 篇（防止一时兴起）</li>
      <li>定期会清除无法访问链接 (14 天)</li>
      <li>现已不添加资源类网站</li>
    </ul>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
  const friendCards = document.querySelectorAll('.friend-card');

  friendCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
      this.style.boxShadow = '0 12px 40px 0 rgba(31, 38, 135, 0.45)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '';
    });
  });
});
</script>
{% endraw %}