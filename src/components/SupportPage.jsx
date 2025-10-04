import React, { useState } from 'react'
import './SupportPage.css'

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState('contact')
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  })

  const faqData = [
    {
      question: "如何开始投资RWA资产？",
      answer: "您需要先完成实名认证和风险评估，然后选择您感兴趣的RWA资产类别进行投资。我们的AI系统会为您推荐合适的投资方案。"
    },
    {
      question: "投资RWA资产有哪些风险？",
      answer: "RWA投资涉及市场风险、流动性风险和特定资产风险。我们通过AI智能风控系统来监控和管理这些风险，但投资仍需谨慎。"
    },
    {
      question: "资金安全如何保障？",
      answer: "所有资金都存放在受监管的第三方托管机构，采用多重签名和智能合约技术确保资金安全。"
    },
    {
      question: "提现需要多长时间？",
      answer: "标准提现处理时间为1-3个工作日，具体时间取决于银行处理速度。"
    },
    {
      question: "如何联系客服？",
      answer: "您可以通过在线聊天、客服邮箱或电话联系我们。工作时间：周一至周五 9:00-18:00。"
    }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFeedbackForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmitFeedback = (e) => {
    e.preventDefault()
    // 这里可以添加表单提交逻辑
    console.log('反馈表单提交:', feedbackForm)
    alert('感谢您的反馈！我们会尽快处理您的请求。')
    setFeedbackForm({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: 'general'
    })
  }

  const startChat = () => {
    alert('在线客服系统即将开启...')
    // 这里可以集成第三方聊天系统
  }

  return (
    <div className="support-page">
      <div className="support-container">
        <div className="support-header">
          <h1 className="support-title">客服支持中心</h1>
          <p className="support-subtitle">我们随时为您提供帮助和支持</p>
        </div>

        {/* 快速联系卡片 */}
        <div className="quick-contact-cards">
          <div className="contact-card" onClick={startChat}>
            <div className="card-icon">💬</div>
            <h3>在线聊天</h3>
            <p>实时客服支持</p>
            <span className="status-badge online">在线</span>
          </div>
          
          <div className="contact-card">
            <div className="card-icon">📧</div>
            <h3>客服邮箱</h3>
            <p>support@airwa-platform.com</p>
            <span className="response-time">24小时内回复</span>
          </div>
          
          <div className="contact-card">
            <div className="card-icon">📞</div>
            <h3>客服热线</h3>
            <p>400-888-8888</p>
            <span className="working-hours">工作日 9:00-18:00</span>
          </div>
        </div>

        {/* 标签页导航 */}
        <div className="support-tabs">
          <button 
            className={`tab-button ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            联系方式
          </button>
          <button 
            className={`tab-button ${activeTab === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            常见问题
          </button>
          <button 
            className={`tab-button ${activeTab === 'feedback' ? 'active' : ''}`}
            onClick={() => setActiveTab('feedback')}
          >
            意见反馈
          </button>
        </div>

        {/* 标签页内容 */}
        <div className="tab-content">
          {activeTab === 'contact' && (
            <div className="contact-info">
              <div className="contact-section">
                <h3>📞 电话支持</h3>
                <p><strong>客服热线：</strong>400-888-8888</p>
                <p><strong>工作时间：</strong>周一至周五 9:00-18:00（法定节假日除外）</p>
              </div>
              
              <div className="contact-section">
                <h3>📧 邮件支持</h3>
                <p><strong>客服邮箱：</strong>support@airwa-platform.com</p>
                <p><strong>技术支持：</strong>tech@airwa-platform.com</p>
                <p><strong>商务合作：</strong>business@airwa-platform.com</p>
              </div>
              
              <div className="contact-section">
                <h3>📍 办公地址</h3>
                <p>北京市朝阳区金融科技园区A座18层</p>
                <p>邮编：100000</p>
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="faq-section">
              {faqData.map((faq, index) => (
                <div key={index} className="faq-item">
                  <div className="faq-question">
                    <span className="question-icon">❓</span>
                    {faq.question}
                  </div>
                  <div className="faq-answer">
                    <span className="answer-icon">💡</span>
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="feedback-section">
              <form onSubmit={handleSubmitFeedback} className="feedback-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">姓名 *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={feedbackForm.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">邮箱 *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={feedbackForm.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="category">问题类型</label>
                    <select
                      id="category"
                      name="category"
                      value={feedbackForm.category}
                      onChange={handleInputChange}
                    >
                      <option value="general">一般问题</option>
                      <option value="technical">技术问题</option>
                      <option value="investment">投资相关</option>
                      <option value="suggestion">意见建议</option>
                      <option value="complaint">投诉举报</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">主题 *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={feedbackForm.subject}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">详细描述 *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={feedbackForm.message}
                    onChange={handleInputChange}
                    placeholder="请详细描述您的问题或建议..."
                    required
                  />
                </div>
                
                <button type="submit" className="submit-button">
                  提交反馈
                </button>
              </form>
            </div>
          )}
        </div>

        {/* 紧急联系信息 */}
        <div className="emergency-contact">
          <h3>⚠️ 紧急情况</h3>
          <p>如遇账户安全、资金异常等紧急问题，请立即联系：</p>
          <div className="emergency-info">
            <span className="emergency-phone">📞 紧急热线：400-999-9999</span>
            <span className="emergency-email">📧 紧急邮箱：emergency@airwa-platform.com</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SupportPage