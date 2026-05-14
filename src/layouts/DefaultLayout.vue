<script setup lang="ts">
import { useUserStore } from '@/stores/user'

interface MenuItem {
  path: string
  title: string
  icon: string
}

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const isCollapsed = shallowRef(false)

const menuItems: MenuItem[] = [
  { path: '/home', title: '主页', icon: '⌂' },
  { path: '/xxx', title: 'xxx管理', icon: '◈' },
]

const currentTitle = computed(() => {
  return menuItems.find((item) => item.path === route.path)?.title || 'xx一站式'
})

const userName = computed(() => {
  return userStore.userInfo?.name || '李元'
})

function toggleSidebar() {
  isCollapsed.value = !isCollapsed.value
}

function handleSelect(path: string) {
  router.push(path)
}

function handleLogout() {
  userStore.logout()
  router.push('/home')
}
</script>

<template>
  <div class="app-layout" :class="{ 'is-collapsed': isCollapsed }">
    <aside class="app-sidebar">
      <div class="sidebar-logo">
        <span class="brand-mark">BOE</span>
        <span class="portal-link">前往集团门户 »</span>
      </div>

      <div class="sidebar-body">
        <div class="sidebar-search">
          <el-input v-if="!isCollapsed" placeholder="搜索..." size="small" clearable>
            <template #suffix>
              <span class="search-icon">⌕</span>
            </template>
          </el-input>
        </div>

        <nav class="sidebar-menu">
          <button
            v-for="item in menuItems"
            :key="item.path"
            class="menu-item"
            :class="{ active: route.path === item.path }"
            :title="item.title"
            type="button"
            @click="handleSelect(item.path)"
          >
            <span class="menu-icon">{{ item.icon }}</span>
            <span class="menu-label">{{ item.title }}</span>
          </button>
        </nav>

        <button
          class="sidebar-tools"
          type="button"
          :title="isCollapsed ? '展开' : '收起'"
          @click="toggleSidebar"
        >
          {{ isCollapsed ? '»' : '•••' }}
        </button>
      </div>
    </aside>

    <section class="app-main">
      <header class="app-header">
        <div class="header-left">
          <button class="collapse-btn" type="button" @click="toggleSidebar">
            {{ isCollapsed ? '☰' : '≡' }}
          </button>
          <span class="system-title">脚手架工程</span>
          <span class="page-title">{{ currentTitle }}</span>
        </div>

        <div class="header-right">
          <span class="greeting">您好，{{ userName }}</span>
          <span class="header-avatar">{{ userName.slice(0, 1) }}</span>
          <span class="header-divider" />
          <el-dropdown trigger="click">
            <el-button type="primary" size="small">帮助</el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>帮助中心</el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <main class="app-content">
        <router-view />
      </main>

      <footer class="app-footer">CopyRight© 京东方科技集团股份有限公司版权所有</footer>
    </section>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  background: #eef3f9;
  color: #172b4d;
  transition: grid-template-columns 0.2s ease;
}

.app-layout.is-collapsed {
  grid-template-columns: 56px minmax(0, 1fr);
}

.app-sidebar {
  min-height: 100vh;
  background: #0968bb;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.sidebar-logo,
.app-header {
  height: 44px;
}

.sidebar-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.brand-mark {
  font-size: 22px;
  line-height: 1;
  font-weight: 700;
  letter-spacing: 0;
}

.portal-link {
  font-size: 12px;
  color: #d8ecff;
}

.sidebar-body {
  position: relative;
  flex: 1;
  padding: 14px 8px 48px;
  overflow: hidden;
}

.sidebar-search {
  height: 30px;
  margin-bottom: 12px;
}

.search-icon {
  color: #0b6fd3;
}

.sidebar-menu {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.menu-item {
  height: 34px;
  width: 100%;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: #e8f5ff;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 12px;
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
}

.menu-item:hover,
.menu-item.active {
  background: #e9f4ff;
  color: #0871de;
}

.menu-icon {
  width: 18px;
  text-align: center;
  flex: 0 0 18px;
  font-size: 14px;
}

.menu-label {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
}

.sidebar-tools {
  position: absolute;
  right: 8px;
  bottom: 10px;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: #287bd0;
  color: #fff;
  cursor: pointer;
}

.app-layout.is-collapsed .sidebar-logo {
  gap: 0;
}

.app-layout.is-collapsed .brand-mark {
  font-size: 14px;
}

.app-layout.is-collapsed .portal-link,
.app-layout.is-collapsed .menu-label,
.app-layout.is-collapsed .sidebar-search {
  display: none;
}

.app-layout.is-collapsed .sidebar-body {
  padding-inline: 8px;
}

.app-layout.is-collapsed .menu-item {
  justify-content: center;
  padding: 0;
}

.app-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background: #fff;
  border-bottom: 1px solid #e2eaf4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  flex: 0 0 auto;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  min-width: 0;
}

.header-left {
  gap: 10px;
}

.header-right {
  gap: 12px;
}

.collapse-btn {
  width: 26px;
  height: 26px;
  border: 0;
  background: #eef6ff;
  color: #0b6fd3;
  cursor: pointer;
}

.system-title {
  color: #29384d;
  font-size: 14px;
  font-weight: 600;
}

.page-title {
  color: #7d8da5;
  font-size: 12px;
}

.greeting {
  color: #25344d;
  font-size: 12px;
}

.header-avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid #d5e2f2;
  background: #f6f9fe;
  color: #4b77b0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.header-divider {
  width: 1px;
  height: 16px;
  background: #1874e8;
}

.app-content {
  flex: 1;
  min-height: 0;
  padding: 14px 16px 10px;
  overflow: auto;
}

.app-footer {
  height: 20px;
  color: #8b9bb0;
  text-align: center;
  font-size: 11px;
  line-height: 20px;
}

@media (max-width: 900px) {
  .app-layout {
    grid-template-columns: 56px minmax(0, 1fr);
  }

  .portal-link,
  .menu-label,
  .sidebar-search,
  .page-title {
    display: none;
  }

  .menu-item {
    justify-content: center;
    padding: 0;
  }
}
</style>
