import React, { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import BrainNodes3D from './BrainNodes3D'
import InvestmentChart from './InvestmentChart'
import './HomePage.css'

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false)
  const activeInvestors = 8542

  return (
    <div className="homepage">
      {/* 英雄区域 */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-highlight">AI智能</span>驱动
              <br />
              <span className="hero-highlight">实物资产</span>投资新时代
            </h1>
            <p className="hero-description">
              融合人工智能与区块链技术，重新定义实物资产投资体验。
              通过先进的AI算法分析，为投资者提供智能化的资产配置方案。
            </p>
            <div className="hero-actions">
              <button className="cta-button primary">开始投资</button>
              <button className="cta-button secondary">了解更多</button>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">¥15.8亿</div>
              <div className="stat-label">管理资产规模</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">23.6%</div>
              <div className="stat-label">年均收益率</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8,542</div>
              <div className="stat-label">活跃投资者</div>
            </div>
          </div>
        </div>
      </section>

      {/* 特性介绍 */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">核心优势</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">AI智能分析</h3>
              <p className="feature-description">
                基于深度学习的市场预测模型，实时分析资产价值变化趋势
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏢</div>
              <h3 className="feature-title">实物资产</h3>
              <p className="feature-description">
                涵盖房地产、基础设施、大宗商品等多元化实物资产类别
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">安全保障</h3>
              <p className="feature-description">
                区块链技术确保资产透明度和交易安全性
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3 className="feature-title">稳定收益</h3>
              <p className="feature-description">
                历史年化收益率15%-25%，风险可控的稳定回报
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 投资流程 */}
      <section className="process-section">
        <div className="container">
          <h2 className="section-title">投资流程</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3 className="step-title">注册认证</h3>
              <p className="step-description">完成实名认证，开启投资之旅</p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3 className="step-title">风险评估</h3>
              <p className="step-description">AI智能评估您的风险承受能力</p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3 className="step-title">资产配置</h3>
              <p className="step-description">个性化推荐最优投资组合</p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3 className="step-title">开始投资</h3>
              <p className="step-description">一键投资，实时监控收益</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI智能因子网络 */}
      <section className="ai-brain-section">
        <div className="container">
          <h2 className="section-title">AI智能因子网络</h2>
          <p className="section-subtitle">
            基于深度学习的智能分析系统，实时处理2500+个投资因子
          </p>
          <div className="brain-container">
            <Canvas camera={{ position: [0, 0, 8] }}>
              <BrainNodes3D isVisible={true} />
            </Canvas>
          </div>
          <div className="ai-features">
            <div className="ai-feature">
              <div className="feature-icon">🧠</div>
              <h3 className="feature-title">多因子分析</h3>
              <p className="feature-desc">综合分析技术指标、基本面、情绪因子</p>
            </div>
            <div className="ai-feature">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">实时预测</h3>
              <p className="feature-desc">毫秒级响应，实时生成投资建议</p>
            </div>
            <div className="ai-feature">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">风险控制</h3>
              <p className="feature-desc">智能风控系统，动态调整投资策略</p>
            </div>
          </div>
        </div>
      </section>

      {/* 投资者收益表现 */}
      <section className="performance-section">
        <div className="container">
          <h2 className="section-title">投资者收益表现</h2>
          <p className="section-subtitle">
            历史数据验证，稳定超越市场基准表现
          </p>
          <div className="chart-container">
            <InvestmentChart />
          </div>
          <div className="performance-stats">
            <div className="performance-stat">
              <div className="stat-number">23.6%</div>
              <div className="stat-label">年均收益率</div>
            </div>
            <div className="performance-stat">
              <div className="stat-number">98.7%</div>
              <div className="stat-label">正收益概率</div>
            </div>
            <div className="performance-stat">
              <div className="stat-number">15.2%</div>
              <div className="stat-label">超额收益</div>
            </div>
          </div>
        </div>
      </section>

      {/* 合作伙伴 */}
      <section className="partners-section">
        <div className="container">
          <h2 className="section-title">合作伙伴</h2>
          <div className="partners-grid">
            <div className="partner-logo">蚂蚁集团</div>
            <div className="partner-logo">腾讯云</div>
            <div className="partner-logo">华为云</div>
            <div className="partner-logo">中国银行</div>
            <div className="partner-logo">平安保险</div>
            <div className="partner-logo">京东数科</div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage