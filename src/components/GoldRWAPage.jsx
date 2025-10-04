import React, { useState } from 'react'
import './GoldRWAPage.css'

const GoldRWAPage = () => {
  const [investmentAmount, setInvestmentAmount] = useState(100)
  const [quantity, setQuantity] = useState(1)

  const handleInvest = () => {
    const totalAmount = investmentAmount * quantity
    alert(`确认投资黄金RWA资产：${quantity}份，总计${totalAmount} USDT`)
  }

  const handleQuantityChange = (value) => {
    const newQuantity = Math.max(1, Math.min(100, value))
    setQuantity(newQuantity)
  }

  return (
    <div className="gold-rwa-page">
      {/* 英雄区域 */}
      <section className="asset-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">黄金RWA资产</h1>
            <p className="hero-subtitle">
              实物黄金资产数字化，稳定收益的避险选择
            </p>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">8.5%</div>
                <div className="stat-label">预期年化收益</div>
              </div>
              <div className="stat">
                <div className="stat-value">低风险</div>
                <div className="stat-label">风险等级</div>
              </div>
              <div className="stat">
                <div className="stat-value">12个月</div>
                <div className="stat-label">投资周期</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 资产详情 */}
      <section className="asset-details">
        <div className="container">
          <div className="details-grid">
            <div className="detail-card">
              <h3 className="detail-title">资产概况</h3>
              <div className="detail-content">
                <p>• 实物黄金存储于瑞士金库</p>
                <p>• 每份对应重量实物黄金</p>
                <p>• 24小时实时价格监控</p>
                <p>• 专业保险保障</p>
              </div>
            </div>
            
            <div className="detail-card">
              <h3 className="detail-title">收益特点</h3>
              <div className="detail-content">
                <p>• 稳定年化收益8.5%</p>
                <p>• 季度分红支付</p>
                <p>• 金价上涨额外收益</p>
                <p>• 通胀对冲功能</p>
              </div>
            </div>
            
            <div className="detail-card">
              <h3 className="detail-title">安全保障</h3>
              <div className="detail-content">
                <p>• 实物资产100%抵押</p>
                <p>• 第三方审计验证</p>
                <p>• 多重签名钱包管理</p>
                <p>• 法律合规保障</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 投资区域 */}
      <section className="investment-section">
        <div className="container">
          <h2 className="section-title">立即投资</h2>
          <div className="investment-card">
            <div className="investment-info">
              <div className="price-info">
                <span className="price-label">投资单位：</span>
                <span className="price-value">100 USDT/份</span>
              </div>
              <div className="min-invest">最低投资：1份 (100 USDT)</div>
            </div>
            
            <div className="investment-controls">
              <div className="quantity-control">
                <label htmlFor="quantity">投资份数：</label>
                <div className="quantity-input">
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(quantity - 1)}
                  >
                    -
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                    min="1"
                    max="100"
                  />
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div className="total-amount">
                总计：<span className="amount">{investmentAmount * quantity} USDT</span>
              </div>
              
              <button className="invest-btn" onClick={handleInvest}>
                立即投资
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 风险提示 */}
      <section className="risk-notice">
        <div className="container">
          <h3 className="risk-title">风险提示</h3>
          <p className="risk-content">
            投资有风险，入市需谨慎。黄金价格可能受国际市场波动影响，
            过往业绩不代表未来表现。请根据自身风险承受能力合理投资。
          </p>
        </div>
      </section>
    </div>
  )
}

export default GoldRWAPage