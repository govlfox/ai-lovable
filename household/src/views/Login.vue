<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = ref({ email: '', password: '' })
const showPassword = ref(false)

onMounted(() => {
  if (auth.isLoggedIn) router.replace('/')
})

const submit = async () => {
  const ok = await auth.login(form.value)
  if (ok) router.replace('/')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <!-- 로고 -->
      <div class="auth-logo">
        <i class="fa-solid fa-wallet"></i>
        <span>MoneyBook</span>
      </div>
      <h5 class="auth-title">로그인</h5>
      <p class="auth-sub">가계부를 관리하려면 로그인하세요</p>

      <!-- 에러 메시지 -->
      <div v-if="auth.error" class="alert alert-danger d-flex align-items-center gap-2 py-2">
        <i class="fa-solid fa-circle-exclamation"></i>
        <span>{{ auth.error }}</span>
        <button type="button" class="btn-close ms-auto" @click="auth.clearError()"></button>
      </div>

      <form @submit.prevent="submit" novalidate>
        <!-- 이메일 -->
        <div class="mb-3">
          <label class="form-label">이메일</label>
          <div class="input-group">
            <span class="input-group-text"><i class="fa-solid fa-envelope"></i></span>
            <input
              v-model="form.email"
              type="email"
              class="form-control"
              placeholder="example@email.com"
              required
              autocomplete="email"
            />
          </div>
        </div>

        <!-- 비밀번호 -->
        <div class="mb-4">
          <label class="form-label">비밀번호</label>
          <div class="input-group">
            <span class="input-group-text"><i class="fa-solid fa-lock"></i></span>
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control"
              placeholder="비밀번호 입력"
              required
              autocomplete="current-password"
            />
            <button
              type="button"
              class="input-group-text btn-eye"
              @click="showPassword = !showPassword"
            >
              <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
            </button>
          </div>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100 auth-btn"
          :disabled="auth.loading"
        >
          <span v-if="auth.loading" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fa-solid fa-right-to-bracket me-2"></i>
          로그인
        </button>
      </form>

      <hr class="my-3" />
      <p class="text-center mb-0 auth-switch">
        계정이 없으신가요?
        <RouterLink to="/register" class="fw-semibold">회원가입</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  padding: 1.5rem;
}
.auth-card {
  background: #fff;
  border-radius: 16px;
  padding: 2.5rem 2rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}
.auth-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  font-size: 1.4rem;
  font-weight: 700;
  color: #4f46e5;
  margin-bottom: 1.2rem;
}
.auth-logo i {
  font-size: 1.6rem;
}
.auth-title {
  text-align: center;
  font-weight: 700;
  font-size: 1.3rem;
  color: #1e293b;
  margin-bottom: 0.3rem;
}
.auth-sub {
  text-align: center;
  color: #64748b;
  font-size: 0.88rem;
  margin-bottom: 1.5rem;
}
.form-label {
  font-weight: 600;
  font-size: 0.88rem;
  color: #374151;
}
.input-group-text {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #64748b;
}
.form-control {
  border-color: #e2e8f0;
}
.form-control:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
}
.btn-eye {
  cursor: pointer;
  border-left: none !important;
}
.btn-eye:hover {
  background: #e2e8f0;
}
.auth-btn {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  border: none;
  font-weight: 600;
  padding: 0.65rem;
  font-size: 0.95rem;
  border-radius: 8px;
  transition: opacity 0.2s;
}
.auth-btn:hover:not(:disabled) {
  opacity: 0.9;
}
.auth-switch {
  font-size: 0.88rem;
  color: #64748b;
}
.auth-switch a {
  color: #4f46e5;
  text-decoration: none;
}
.auth-switch a:hover {
  text-decoration: underline;
}
</style>
