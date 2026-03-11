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
    <p>个人觉得很有帮助的博客、网站</p>
  </div>

  <div class="friends-grid">
    <a href="https://lave.fun/cn/" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);">🌱</div>
      <div class="friend-info">
        <h3>Lave's Cabin</h3>
        <p>分享编程的快乐，用代码种下一片花园</p>
      </div>
    </a>

    <a href="https://liveout.cn/" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #ee0979 0%, #ff6a00 100%);">🏠</div>
      <div class="friend-info">
        <h3>Echo</h3>
        <p>全栈技术分享，从前端到后端到运维</p>
      </div>
    </a>

    <a href="https://www.cuiliangblog.cn/" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);">☁️</div>
      <div class="friend-info">
        <h3>崔亮的博客</h3>
        <p>技术大佬、全栈笔记大佬</p>
      </div>
    </a>

    <a href="https://bugstack.cn/" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #fceabb 0%, #f8b500 100%);">🧮</div>
      <div class="friend-info">
        <h3>小傅哥</h3>
        <p>小傅哥 bugstack 虫洞栈</p>
      </div>
    </a>

    <a href="https://xiaolincoding.com/" class="glassy-card friend-card">
      <div class="friend-icon" style="background: linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%);">🎨</div>
      <div class="friend-info">
        <h3>小林coding | Java面试学习</h3>
        <p>UI/UX 设计分享，用设计讲故事</p>
      </div>
    </a>
  </div>

  <div class="glassy-card friend-apply">
    <h3>💌 申请友链</h3>
    
    <h4 style="margin-top: 20px; margin-bottom: 15px;">申请格式</h4>
    <pre style="background: rgba(0, 0, 0, 0.2); padding: 15px; border-radius: 8px; margin: 15px 0;">
名称: Sleepy Ailurus
介绍: 一个互联网的蒟蒻
链接: https://ailurus.icu/
联系邮箱：1104219140@qq.com
    </pre>
    
    <h4 style="margin-top: 30px; margin-bottom: 15px;">博客要求</h4>
    <ul style="margin: 20px 0; padding-left: 20px;">
      <li>添加本站点到友链</li>
      <li>博客互相分享笔记、生活、技术等内容</li>
      <li>一起学习、一起进步!</li>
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