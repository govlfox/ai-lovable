<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <div v-if="auth.isLoggedIn" class="app-shell">
    <!-- 사이드바 -->
    <aside class="sidebar">
      <div class="brand">
        <i class="fa-solid fa-wallet brand-icon"></i>
        <div>
          <div class="brand-title">MoneyBook</div>
          <div class="brand-sub">Smart Ledger</div>
        </div>
      </div>

      <nav class="nav flex-column gap-1">
        <RouterLink to="/" class="nav-link" active-class="active" exact-active-class="active">
          <i class="fa-solid fa-chart-pie"></i> 대시보드
        </RouterLink>
        <RouterLink to="/transactions" class="nav-link" active-class="active">
          <i class="fa-solid fa-list-ul"></i> 거래 내역
        </RouterLink>
        <RouterLink to="/add" class="nav-link" active-class="active">
          <i class="fa-solid fa-plus-circle"></i> 거래 추가
        </RouterLink>
      </nav>

      <!-- 사용자 정보 + 로그아웃 -->
      <div class="sidebar-user">
        <div class="user-avatar">
          {{ auth.username.charAt(0).toUpperCase() }}
        </div>
        <div class="user-info">
          <div class="user-name">{{ auth.username }}</div>
          <div class="user-email">{{ auth.user?.email }}</div>
        </div>
        <button class="btn-logout" title="로그아웃" @click="logout">
          <i class="fa-solid fa-right-from-bracket"></i>
        </button>
      </div>

      <div class="sidebar-footer">
        <i class="fa-solid fa-circle-info"></i> Vue 3 · Pinia · Bootstrap 5
      </div>
    </aside>

    <main class="main-content">
      <RouterView />
    </main>
  </div>

  <!-- 비로그인: 인증 페이지만 렌더링 -->
  <RouterView v-else />
</template>

<style scoped>
/* 사용자 정보 영역 */
.sidebar-user {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 1rem;
  margin: 0.5rem 0.5rem 0;
  background: rgba(255, 255, 255, 0.07);
  border-radius: 10px;
}
.user-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.user-info {
  flex: 1;
  overflow: hidden;
}
.user-name {
  font-size: 0.82rem;
  font-weight: 600;
  color: #f1f5f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-email {
  font-size: 0.72rem;
  color: #94a3b8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.btn-logout {
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 6px;
  transition: color 0.2s, background 0.2s;
  flex-shrink: 0;
}
.btn-logout:hover {
  color: #f87171;
  background: rgba(248, 113, 113, 0.12);
}
</style>
