<script setup lang="ts"></script>

<template>
  <div class="home-page">
    <div class="dashboard-grid">
      <section class="empty-panel">
        <div class="empty-illustration">
          <div class="box-lid" />
          <div class="box-body" />
        </div>
        <p>暂无内容</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100%;
}

.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(120px, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}

.shortcut-card {
  height: 74px;
  border: 1px solid #eef3fb;
  border-radius: 4px;
  background: #fff;
  color: #1f2f46;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.shortcut-card:hover {
  border-color: #72a7ff;
  box-shadow: 0 6px 18px rgba(27, 103, 206, 0.12);
}

.shortcut-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #dfeeff, #1d74ee);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.shortcut-title {
  font-size: 12px;
}

.dashboard-grid {
  display: grid;
  gap: 16px;
  min-height: calc(100vh - 176px);
}

.empty-panel {
  background: #fff;
  border: 1px solid #eef3fb;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #25344d;
  min-height: 460px;
}

.empty-illustration {
  position: relative;
  width: 88px;
  height: 72px;
  margin-bottom: 16px;
}

.box-body {
  position: absolute;
  left: 18px;
  bottom: 0;
  width: 52px;
  height: 42px;
  background: linear-gradient(135deg, #7ab9ff, #2d82f4);
  clip-path: polygon(0 20%, 50% 0, 100% 20%, 100% 100%, 0 100%);
}

.box-lid {
  position: absolute;
  left: 6px;
  top: 18px;
  width: 76px;
  height: 30px;
  background: linear-gradient(135deg, #9ed0ff, #2f84ee);
  clip-path: polygon(18% 0, 82% 0, 100% 55%, 50% 42%, 0 55%);
  z-index: 2;
}

.right-widgets {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.todo-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.todo-card {
  height: 42px;
  background: #fff;
  border-radius: 4px;
  border-left: 4px solid currentColor;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  box-shadow: 0 1px 3px rgba(38, 83, 152, 0.08);
}

.todo-card span {
  color: #3e5878;
  font-size: 12px;
}

.todo-card strong {
  font-size: 22px;
}

.todo-card.danger {
  color: #ff6a6a;
}

.todo-card.primary {
  color: #1f75ff;
}

.widget-panel {
  background: #fff;
  border: 1px solid #edf2fa;
  padding: 10px;
}

.widget-panel header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid #e6edf7;
  color: #1c3d69;
  font-size: 13px;
}

.widget-panel a {
  color: #1a73ff;
  font-size: 12px;
}

.news-item {
  display: grid;
  grid-template-columns: 82px 1fr;
  gap: 8px;
  padding: 10px 0 0;
}

.news-thumb {
  height: 56px;
  background: linear-gradient(135deg, #0071e8, #11c0ff);
  color: #fff;
  font-size: 28px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.news-item h3,
.notice-list span {
  margin: 0;
  color: #25344d;
  font-size: 12px;
  line-height: 1.45;
}

.news-item p,
.notice-list time {
  color: #8ca0ba;
  font-size: 11px;
}

.notice-list {
  list-style: none;
  padding: 2px 0 0;
  margin: 0;
}

.notice-list li {
  padding: 10px 6px;
  border-bottom: 1px solid #edf2fa;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

@media (max-width: 1180px) {
  .shortcut-grid {
    grid-template-columns: repeat(3, minmax(140px, 1fr));
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
