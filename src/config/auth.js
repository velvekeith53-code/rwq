import { supabase } from './supabase.js'

// 用户认证API
export const authAPI = {
  // 用户注册
  async signUp(userData) {
    try {
      const { email, password, username } = userData
      
      // 1. 使用Supabase Auth注册用户
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username: username,
            created_at: new Date().toISOString()
          }
        }
      })
      
      if (authError) throw authError
      
      // 2. 在users表中创建用户记录
      if (authData.user) {
        const { error: dbError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            email: email,
            username: username,
            created_at: new Date().toISOString(),
            last_login: new Date().toISOString(),
            status: 'active'
          })
        
        if (dbError) throw dbError
      }
      
      return {
        success: true,
        message: '注册成功！请检查您的邮箱验证账户。',
        user: authData.user
      }
    } catch (error) {
      console.error('注册错误:', error)
      return {
        success: false,
        message: this.getErrorMessage(error),
        error: error.message
      }
    }
  },

  // 用户登录
  async signIn(credentials) {
    try {
      const { email, password, rememberMe } = credentials
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      
      if (error) throw error
      
      // 更新最后登录时间
      if (data.user) {
        await supabase
          .from('users')
          .update({ last_login: new Date().toISOString() })
          .eq('id', data.user.id)
      }
      
      return {
        success: true,
        message: '登录成功！',
        user: data.user,
        session: data.session
      }
    } catch (error) {
      console.error('登录错误:', error)
      return {
        success: false,
        message: this.getErrorMessage(error),
        error: error.message
      }
    }
  },

  // 用户登出
  async signOut() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      return {
        success: true,
        message: '登出成功！'
      }
    } catch (error) {
      console.error('登出错误:', error)
      return {
        success: false,
        message: '登出失败，请重试。',
        error: error.message
      }
    }
  },

  // 获取当前用户信息
  async getCurrentUser() {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error) throw error
      
      if (user) {
        // 获取用户详细信息
        const { data: userData, error: dbError } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()
        
        if (dbError) throw dbError
        
        return {
          success: true,
          user: { ...user, ...userData }
        }
      }
      
      return { success: false, user: null }
    } catch (error) {
      console.error('获取用户信息错误:', error)
      return {
        success: false,
        user: null,
        error: error.message
      }
    }
  },

  // 重置密码
  async resetPassword(email) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      })
      
      if (error) throw error
      
      return {
        success: true,
        message: '密码重置链接已发送到您的邮箱！'
      }
    } catch (error) {
      console.error('重置密码错误:', error)
      return {
        success: false,
        message: this.getErrorMessage(error),
        error: error.message
      }
    }
  },

  // 更新用户资料
  async updateProfile(userId, profileData) {
    try {
      const { error } = await supabase
        .from('users')
        .update(profileData)
        .eq('id', userId)
      
      if (error) throw error
      
      return {
        success: true,
        message: '资料更新成功！'
      }
    } catch (error) {
      console.error('更新资料错误:', error)
      return {
        success: false,
        message: '资料更新失败，请重试。',
        error: error.message
      }
    }
  },

  // 错误消息处理
  getErrorMessage(error) {
    const errorMessages = {
      'Invalid login credentials': '邮箱或密码错误，请重试。',
      'Email not confirmed': '邮箱未验证，请先验证您的邮箱。',
      'User already registered': '该邮箱已被注册，请使用其他邮箱或尝试登录。',
      'Weak password': '密码强度不足，请使用至少6位字符的密码。',
      'Invalid email': '邮箱格式不正确，请检查后重试。'
    }
    
    return errorMessages[error.message] || '操作失败，请重试。'
  },

  // 检查邮箱是否已注册
  async checkEmailExists(email) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('email')
        .eq('email', email)
        .single()
      
      if (error && error.code !== 'PGRST116') {
        throw error
      }
      
      return { exists: !!data }
    } catch (error) {
      console.error('检查邮箱错误:', error)
      return { exists: false, error: error.message }
    }
  }
}

// 用户会话管理
export const sessionManager = {
  // 保存会话到本地存储
  saveSession(session) {
    if (session) {
      localStorage.setItem('supabase.auth.token', session.access_token)
      localStorage.setItem('supabase.auth.refresh_token', session.refresh_token)
    }
  },

  // 从本地存储获取会话
  getSession() {
    const token = localStorage.getItem('supabase.auth.token')
    const refreshToken = localStorage.getItem('supabase.auth.refresh_token')
    
    if (token && refreshToken) {
      return {
        access_token: token,
        refresh_token: refreshToken
      }
    }
    
    return null
  },

  // 清除会话
  clearSession() {
    localStorage.removeItem('supabase.auth.token')
    localStorage.removeItem('supabase.auth.refresh_token')
  },

  // 检查会话是否有效
  async validateSession() {
    try {
      const session = this.getSession()
      if (!session) return false
      
      const { data: { user }, error } = await supabase.auth.getUser(session.access_token)
      return !error && !!user
    } catch (error) {
      return false
    }
  }
}

export default authAPI