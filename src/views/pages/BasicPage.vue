<script setup lang="ts">
const route = useRoute()
const title = computed(() => String(route.meta.title || '业务模块'))
</script>

<template>
  <section class="basic-page">
    <header class="page-heading">
      <h1>{{ title }}</h1>
      <p>当前模块内容区域</p>
    </header>
    <div class="placeholder-panel">
      <div class="placeholder-mark">▦</div>
      <span>暂无内容</span>
    </div>
  </section>
</template>

<style scoped>
.basic-page {
  min-height: 100%;
  background: #fff;
  border: 1px solid #edf2fa;
  padding: 24px;
}

.page-heading {
  border-bottom: 1px solid #edf2fa;
  padding-bottom: 16px;
}

.page-heading h1 {
  margin: 0 0 8px;
  color: #172b4d;
  font-size: 20px;
  font-weight: 600;
}

.page-heading p {
  margin: 0;
  color: #7d8da5;
  font-size: 13px;
}

.placeholder-panel {
  min-height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8ca0ba;
  gap: 12px;
}

.placeholder-mark {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #e9f2ff;
  color: #2b7df1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
}
</style>
