import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from './api'

export const useAuthStore = defineStore('auth', () => {
  // state — localStorage에서 복원
  const user = ref(JSON.parse(localStorage.getItem('auth_user') || 'null'))
  const loading = ref(false)
  const error = ref(null)

  // getters
  const isLoggedIn = computed(() => !!user.value)
  const username = computed(() => user.value?.username || '')

  // 회원가입
  const register = async ({ username, email, password }) => {
    loading.value = true
    error.value = null
    try {
      // 중복 이메일 체크
      const { data: existing } = await api.get(`/users?email=${encodeURIComponent(email)}`)
      if (existing.length > 0) {
        error.value = '이미 사용 중인 이메일입니다.'
        return false
      }
      // 중복 username 체크
      const { data: existingName } = await api.get(`/users?username=${encodeURIComponent(username)}`)
      if (existingName.length > 0) {
        error.value = '이미 사용 중인 닉네임입니다.'
        return false
      }
      const { data: newUser } = await api.post('/users', {
        username,
        email,
        password, // 실제 서비스에서는 해싱 필요 (여기선 json-server 데모)
        createdAt: new Date().toISOString()
      })
      _setUser(newUser)
      return true
    } catch (e) {
      error.value = '회원가입 중 오류가 발생했습니다.'
      return false
    } finally {
      loading.value = false
    }
  }

  // 로그인
  const login = async ({ email, password }) => {
    loading.value = true
    error.value = null
    try {
      const { data: users } = await api.get(
        `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
      )
      if (users.length === 0) {
        error.value = '이메일 또는 비밀번호가 올바르지 않습니다.'
        return false
      }
      _setUser(users[0])
      return true
    } catch (e) {
      error.value = '로그인 중 오류가 발생했습니다.'
      return false
    } finally {
      loading.value = false
    }
  }

  // 로그아웃
  const logout = () => {
    user.value = null
    localStorage.removeItem('auth_user')
  }

  // 내부 helper
  const _setUser = (u) => {
    // 비밀번호는 저장하지 않음
    const { password: _, ...safeUser } = u
    user.value = safeUser
    localStorage.setItem('auth_user', JSON.stringify(safeUser))
  }

  const clearError = () => { error.value = null }

  return {
    user, loading, error,
    isLoggedIn, username,
    register, login, logout, clearError
  }
})
