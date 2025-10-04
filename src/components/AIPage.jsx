import React from 'react'
import './AIPage.css'

const AIPage = () => {
  return (
    <div className="ai-page">
      {/* 英雄区域 */}
      <section className="ai-hero">
        <div className="ai-hero-content">
          <h1 className="ai-hero-title">AI智能投资策略</h1>
          <p className="ai-hero-subtitle">
            基于深度学习和量化分析，构建智能投资决策系统
          </p>
          <div className="ai-hero-stats">
            <div className="stat-item">
              <div className="stat-number">98.5%</div>
              <div className="stat-label">策略准确率</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15.2%</div>
              <div className="stat-label">年均收益率</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2,500+</div>
              <div className="stat-label">策略因子</div>
            </div>
          </div>
        </div>
      </section>

      {/* 策略特性 */}
      <section className="ai-features">
        <div className="container">
          <h2 className="section-title">核心策略特性</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3 className="feature-title">深度学习模型</h3>
              <p className="feature-desc">
                基于Transformer和LSTM的时序预测模型，
                精准捕捉市场趋势
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">多因子量化</h3>
              <p className="feature-desc">
                整合技术指标、基本面、情绪因子，
                构建多维投资决策体系
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">实时监控</h3>
              <p className="feature-desc">
                7×24小时市场监控，
                动态调整投资组合权重
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">风险控制</h3>
              <p className="feature-desc">
                多层次风险预警机制，
                确保投资安全边际
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 策略流程 */}
      <section className="ai-process">
        <div className="container">
          <h2 className="section-title">AI策略执行流程</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3 className="step-title">数据采集</h3>
              <p className="step-desc">
                实时获取全球市场数据、新闻舆情、
                宏观经济指标等多维度信息
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3 className="step-title">特征工程</h3>
              <p className="step-desc">
                提取技术指标、基本面因子、
                情绪因子等2500+个有效特征
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3 className="step-title">模型预测</h3>
              <p className="step-desc">
                深度学习模型进行多周期预测，
                生成投资建议和风险评估
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3 className="step-title">策略执行</h3>
              <p className="step-desc">
                自动执行交易指令，
                实时监控持仓和风险敞口
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 策略表现 */}
      <section className="ai-performance">
        <div className="container">
          <h2 className="section-title">策略表现数据</h2>
          <div className="performance-grid">
            <div className="performance-card">
              <div className="performance-value">+152.3%</div>
              <div className="performance-label">累计收益</div>
              <div className="performance-period">(3年)</div>
            </div>
            <div className="performance-card">
              <div className="performance-value">12.8%</div>
              <div className="performance-label">年化波动率</div>
              <div className="performance-period">(低于市场平均)</div>
            </div>
            <div className="performance-card">
              <div className="performance-value">1.18</div>
              <div className="performance-label">夏普比率</div>
              <div className="performance-period">(风险调整后收益)</div>
            </div>
            <div className="performance-card">
              <div className="performance-value">85.7%</div>
              <div className="performance-label">胜率</div>
              <div className="performance-period">(交易成功率)</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA区域 */}
      <section className="ai-cta">
        <div className="container">
          <h2 className="cta-title">开启智能投资之旅</h2>
          <p className="cta-subtitle">
            立即体验AI策略，让专业算法为您的资产增值
          </p>
          <div className="cta-buttons">
            <button className="cta-btn primary">立即体验</button>
            <button className="cta-btn secondary">了解更多</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AIPage