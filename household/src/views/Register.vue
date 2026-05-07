<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = ref({ username: '', email: '', password: '', passwordConfirm: '' })
const showPassword = ref(false)
const showConfirm = ref(false)
const validationError = ref('')

onMounted(() => {
  if (auth.isLoggedIn) router.replace('/')
})

const validate = () => {
  if (!form.value.username.trim()) return '닉네임을 입력해주세요.'
  if (form.value.username.length < 2) return '닉네임은 2자 이상이어야 합니다.'
  if (!form.value.email.trim()) return '이메일을 입력해주세요.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) return '올바른 이메일 형식이 아닙니다.'
  if (!form.value.password) return '비밀번호를 입력해주세요.'
  if (form.value.password.length < 6) return '비밀번호는 6자 이상이어야 합니다.'
  if (form.value.password !== form.value.passwordConfirm) return '비밀번호가 일치하지 않습니다.'
  return ''
}

// 비밀번호 강도 계산
const strengthLevel = computed(() => {
  const pw = form.value.password
  if (!pw) return 0
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw) || /[a-z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
})
const strengthClass = computed(() => {
  const s = strengthLevel.value
  if (s <= 1) return 'weak'
  if (s <= 2) return 'medium'
  return 'strong'
})
const strengthWidth = computed(() => {
  const s = strengthLevel.value
  if (s <= 1) return '33%'
  if (s <= 2) return '66%'
  return '100%'
})
const strengthLabel = computed(() => {
  const s = strengthLevel.value
  if (s <= 1) return '취약한 비밀번호'
  if (s <= 2) return '보통 비밀번호'
  return '강한 비밀번호'
})

const submit = async () => {
  validationError.value = ''
  auth.clearError()
  const msg = validate()
  if (msg) { validationError.value = msg; return }

  const ok = await auth.register({
    username: form.value.username,
    email: form.value.email,
    password: form.value.password
  })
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
      <h5 class="auth-title">회원가입</h5>
      <p class="auth-sub">무료로 가입하고 가계부를 시작하세요</p>

      <!-- 에러 메시지 -->
      <div
        v-if="validationError || auth.error"
        class="alert alert-danger d-flex align-items-center gap-2 py-2"
      >
        <i class="fa-solid fa-circle-exclamation"></i>
        <span>{{ validationError || auth.error }}</span>
        <button
          type="button"
          class="btn-close ms-auto"
          @click="validationError = ''; auth.clearError()"
        ></button>
      </div>

      <form @submit.prevent="submit" novalidate>
        <!-- 닉네임 -->
        <div class="mb-3">
          <label class="form-label">닉네임</label>
          <div class="input-group">
            <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
            <input
              v-model="form.username"
              type="text"
              class="form-control"
              placeholder="사용할 닉네임 입력"
              required
              autocomplete="username"
            />
          </div>
        </div>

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
        <div class="mb-3">
          <label class="form-label">비밀번호</label>
          <div class="input-group">
            <span class="input-group-text"><i class="fa-solid fa-lock"></i></span>
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control"
              placeholder="6자 이상 입력"
              required
              autocomplete="new-password"
            />
            <button
              type="button"
              class="input-group-text btn-eye"
              @click="showPassword = !showPassword"
            >
              <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
            </button>
          </div>
          <!-- 비밀번호 강도 바 -->
          <div class="strength-bar mt-2" v-if="form.password">
            <div
              class="strength-fill"
              :class="strengthClass"
              :style="{ width: strengthWidth }"
            ></div>
          </div>
          <small v-if="form.password" class="strength-label" :class="strengthClass">
            {{ strengthLabel }}
          </small>
        </div>

        <!-- 비밀번호 확인 -->
        <div class="mb-4">
          <label class="form-label">비밀번호 확인</label>
          <div class="input-group">
            <span class="input-group-text"><i class="fa-solid fa-lock"></i></span>
            <input
              v-model="form.passwordConfirm"
              :type="showConfirm ? 'text' : 'password'"
              class="form-control"
              :class="{
                'is-valid': form.passwordConfirm && form.password === form.passwordConfirm,
                'is-invalid': form.passwordConfirm && form.password !== form.passwordConfirm
              }"
              placeholder="비밀번호 재입력"
              required
              autocomplete="new-password"
            />
            <button
              type="button"
              class="input-group-text btn-eye"
              @click="showConfirm = !showConfirm"
            >
              <i :class="showConfirm ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
            </button>
          </div>
          <div class="invalid-feedback">비밀번호가 일치하지 않습니다.</div>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100 auth-btn"
          :disabled="auth.loading"
        >
          <span v-if="auth.loading" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fa-solid fa-user-plus me-2"></i>
          가입하기
        </button>
      </form>

      <hr class="my-3" />
      <p class="text-center mb-0 auth-switch">
        이미 계정이 있으신가요?
        <RouterLink to="/login" class="fw-semibold">로그인</RouterLink>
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
.auth-logo i { font-size: 1.6rem; }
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
.btn-eye:hover { background: #e2e8f0; }

/* 비밀번호 강도 바 */
.strength-bar {
  height: 4px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
}
.strength-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s, background 0.3s;
}
.strength-label {
  font-size: 0.78rem;
  font-weight: 600;
}
.weak   { background: #ef4444; color: #ef4444; width: 33%; }
.medium { background: #f59e0b; color: #f59e0b; width: 66%; }
.strong { background: #10b981; color: #10b981; width: 100%; }

.auth-btn {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  border: none;
  font-weight: 600;
  padding: 0.65rem;
  font-size: 0.95rem;
  border-radius: 8px;
  transition: opacity 0.2s;
}
.auth-btn:hover:not(:disabled) { opacity: 0.9; }
.auth-switch {
  font-size: 0.88rem;
  color: #64748b;
}
.auth-switch a {
  color: #4f46e5;
  text-decoration: none;
}
.auth-switch a:hover { text-decoration: underline; }
</style>
