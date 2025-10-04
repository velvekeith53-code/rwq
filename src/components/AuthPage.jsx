import React, { useState, useEffect } from 'react'
import { authAPI, sessionManager } from '../config/auth'
import './AuthPage.css'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [authMessage, setAuthMessage] = useState({ type: '', text: '' })

  // 切换登录/注册模式
  const toggleMode = () => {
    setIsLogin(!isLogin)
    setFormData({ username: '', email: '', password: '', confirmPassword: '' })
    setErrors({})
  }

  // 处理输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // 检查会话状态
  useEffect(() => {
    const checkAuthStatus = async () => {
      const isValid = await sessionManager.validateSession()
      if (isValid) {
        const { success, user } = await authAPI.getCurrentUser()
        if (success && user) {
          setAuthMessage({ 
            type: 'info', 
            text: `欢迎回来，${user.username || user.email}！` 
          })
        }
      }
    }
    
    checkAuthStatus()
  }, [])

  // 表单验证
  const validateForm = () => {
    const newErrors = {}

    // 用户名验证
    if (!isLogin && !formData.username.trim()) {
      newErrors.username = '用户名不能为空'
    } else if (!isLogin && formData.username.length < 3) {
      newErrors.username = '用户名至少3个字符'
    }

    // 邮箱验证
    if (!formData.email.trim()) {
      newErrors.email = '邮箱不能为空'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }

    // 密码验证
    if (!formData.password) {
      newErrors.password = '密码不能为空'
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少6个字符'
    }

    // 确认密码验证
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault()
    setAuthMessage({ type: '', text: '' })
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    try {
      let result
      
      if (isLogin) {
        // 登录逻辑
        result = await authAPI.signIn({
          email: formData.email,
          password: formData.password,
          rememberMe
        })
        
        if (result.success) {
          // 保存会话
          sessionManager.saveSession(result.session)
          setAuthMessage({ 
            type: 'success', 
            text: result.message 
          })
          
          // 登录成功后跳转或刷新页面
          setTimeout(() => {
            window.location.href = '/'
          }, 1500)
        }
      } else {
        // 注册逻辑
        result = await authAPI.signUp({
          email: formData.email,
          password: formData.password,
          username: formData.username
        })
        
        if (result.success) {
          setAuthMessage({ 
            type: 'success', 
            text: result.message 
          })
          
          // 注册成功后切换到登录模式
          setTimeout(() => {
            setIsLogin(true)
            setFormData({ username: '', email: '', password: '', confirmPassword: '' })
          }, 2000)
        }
      }
      
      if (!result.success) {
        setAuthMessage({ 
          type: 'error', 
          text: result.message 
        })
      }
    } catch (error) {
      console.error('认证错误:', error)
      setAuthMessage({ 
        type: 'error', 
        text: '系统错误，请稍后重试。' 
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">
              {isLogin ? '欢迎回来' : '创建账户'}
            </h1>
            <p className="auth-subtitle">
              {isLogin ? '登录您的账户继续使用' : '注册新账户开始投资之旅'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {/* 认证消息显示 */}
            {authMessage.text && (
              <div className={`auth-message ${authMessage.type}`}>
                {authMessage.text}
              </div>
            )}

            {/* 用户名输入框（仅注册时显示） */}
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="username" className="form-label">用户名</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className={`form-input ${errors.username ? 'error' : ''}`}
                  placeholder="请输入用户名"
                  value={formData.username}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
                {errors.username && <span className="error-message">{errors.username}</span>}
              </div>
            )}

            {/* 邮箱输入框 */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">邮箱地址</label>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="请输入邮箱地址"
                value={formData.email}
                onChange={handleInputChange}
                disabled={isLoading}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            {/* 密码输入框 */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">密码</label>
              <input
                type="password"
                id="password"
                name="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="请输入密码"
                value={formData.password}
                onChange={handleInputChange}
                disabled={isLoading}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            {/* 确认密码输入框（仅注册时显示） */}
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">确认密码</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="请再次输入密码"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            )}

            {/* 记住我和忘记密码（仅登录时显示） */}
            {isLogin && (
              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading}
                  />
                  <span className="checkbox-text">记住我</span>
                </label>
                <a href="#" className="forgot-password">忘记密码？</a>
              </div>
            )}

            {/* 提交按钮 */}
            <button 
              type="submit" 
              className={`submit-button ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  {isLogin ? '登录中...' : '注册中...'}
                </>
              ) : (
                isLogin ? '登录' : '注册'
              )}
            </button>
          </form>

          {/* 切换模式 */}
          <div className="auth-switch">
            <p>
              {isLogin ? '还没有账户？' : '已有账户？'}
              <button type="button" className="switch-button" onClick={toggleMode}>
                {isLogin ? '立即注册' : '立即登录'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage