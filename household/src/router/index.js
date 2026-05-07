import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Transactions from '../views/Transactions.vue'
import AddTransaction from '../views/AddTransaction.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // 인증이 필요한 페이지
    { path: '/',             name: 'dashboard',    component: Dashboard,       meta: { requiresAuth: true } },
    { path: '/transactions', name: 'transactions', component: Transactions,    meta: { requiresAuth: true } },
    { path: '/add',          name: 'add',          component: AddTransaction,  meta: { requiresAuth: true } },

    // 인증 페이지 (비로그인 전용)
    { path: '/login',    name: 'login',    component: Login    },
    { path: '/register', name: 'register', component: Register },

    // 잘못된 경로 → 대시보드로
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

// 네비게이션 가드
router.beforeEach((to) => {
  const user = localStorage.getItem('auth_user')
  const isLoggedIn = !!user

  // 로그인이 필요한 페이지인데 미로그인 → 로그인 페이지로
  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: 'login' }
  }

  // 이미 로그인한 상태에서 로그인/회원가입 페이지 접근 → 대시보드로
  if ((to.name === 'login' || to.name === 'register') && isLoggedIn) {
    return { name: 'dashboard' }
  }
})

export default router
