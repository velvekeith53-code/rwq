import React, { useState, useEffect } from 'react'
import './PortfolioPage.css'

const PortfolioPage = () => {
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 12500,
    totalReturn: 1560,
    returnRate: 14.3,
    assets: [
      {
        id: 1,
        name: '黄金RWA资产',
        type: '实物资产',
        amount: 5000,
        shares: 50,
        currentValue: 5425,
        return: 425,
        returnRate: 8.5,
        color: '#D4AF37'
      },
      {
        id: 2,
        name: '酒店RWA资产',
        type: '实物资产',
        amount: 4000,
        shares: 40,
        currentValue: 4512,
        return: 512,
        returnRate: 12.8,
        color: '#4682B4'
      },
      {
        id: 3,
        name: 'RWA商业地产',
        type: '实物资产',
        amount: 3500,
        shares: 35,
        currentValue: 4035,
        return: 535,
        returnRate: 15.2,
        color: '#A0522D'
      },
      {
        id: 4,
        name: 'AI策略基金',
        type: '数字资产',
        amount: 2000,
        shares: 20,
        currentValue: 2300,
        return: 300,
        returnRate: 15.0,
        color: '#00BFFF'
      }
    ]
  })

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [timeRange, setTimeRange] = useState('1m')
  const [performanceData, setPerformanceData] = useState([])

  // 模拟性能数据
  useEffect(() => {
    const generatePerformanceData = () => {
      const data = []
      const baseValue = 10000
      
      for (let i = 0; i < 30; i++) {
        data.push({
          date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000),
          value: baseValue + Math.random() * 2000 - 1000 + i * 50
        })
      }
      
      return data
    }
    
    setPerformanceData(generatePerformanceData())
  }, [timeRange])

  const handleAssetSelect = (asset) => {
    setSelectedAsset(asset)
  }

  const handleAddInvestment = (assetId, amount) => {
    // 模拟添加投资
    const updatedAssets = portfolioData.assets.map(asset => {
      if (asset.id === assetId) {
        const shares = Math.floor(amount / 100)
        return {
          ...asset,
          amount: asset.amount + amount,
          shares: asset.shares + shares
        }
      }
      return asset
    })
    
    setPortfolioData({
      ...portfolioData,
      assets: updatedAssets
    })
  }

  return (
    <div className="portfolio-page">
      {/* 投资组合概览 */}
      <section className="portfolio-overview">
        <div className="container">
          <div className="overview-header">
            <h1 className="overview-title">我的投资组合</h1>
            <div className="time-range-selector">
              <button 
                className={`time-btn ${timeRange === '1w' ? 'active' : ''}`}
                onClick={() => setTimeRange('1w')}
              >
                1周
              </button>
              <button 
                className={`time-btn ${timeRange === '1m' ? 'active' : ''}`}
                onClick={() => setTimeRange('1m')}
              >
                1月
              </button>
              <button 
                className={`time-btn ${timeRange === '3m' ? 'active' : ''}`}
                onClick={() => setTimeRange('3m')}
              >
                3月
              </button>
              <button 
                className={`time-btn ${timeRange === '1y' ? 'active' : ''}`}
                onClick={() => setTimeRange('1y')}
              >
                1年
              </button>
            </div>
          </div>
          
          <div className="overview-stats">
            <div className="stat-card">
              <div className="stat-value">${portfolioData.totalValue.toLocaleString()}</div>
              <div className="stat-label">投资组合总价值</div>
            </div>
            <div className="stat-card">
              <div className="stat-value positive">+${portfolioData.totalReturn.toLocaleString()}</div>
              <div className="stat-label">总收益</div>
            </div>
            <div className="stat-card">
              <div className="stat-value positive">+{portfolioData.returnRate}%</div>
              <div className="stat-label">收益率</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{portfolioData.assets.length}</div>
              <div className="stat-label">资产数量</div>
            </div>
          </div>
        </div>
      </section>

      {/* 资产分布 */}
      <section className="asset-distribution">
        <div className="container">
          <h2 className="section-title">资产分布</h2>
          <div className="distribution-content">
            <div className="pie-chart-container">
              <div className="pie-chart">
                {portfolioData.assets.map((asset, index) => {
                  const percentage = (asset.amount / portfolioData.totalValue) * 100
                  const rotation = portfolioData.assets
                    .slice(0, index)
                    .reduce((sum, a) => sum + (a.amount / portfolioData.totalValue) * 360, 0)
                  
                  return (
                    <div
                      key={asset.id}
                      className="pie-segment"
                      style={{
                        backgroundColor: asset.color,
                        transform: `rotate(${rotation}deg)`,
                        clipPath: `polygon(50% 50%, 50% 0%, ${percentage > 50 ? '100% 0%, 100% 100%, 50% 100%' : `${50 + Math.sin((percentage * Math.PI) / 180) * 50}% ${50 - Math.cos((percentage * Math.PI) / 180) * 50}%`})`
                      }}
                      onClick={() => handleAssetSelect(asset)}
                    ></div>
                  )
                })}
              </div>
              <div className="chart-center">
                <div className="center-value">${portfolioData.totalValue.toLocaleString()}</div>
                <div className="center-label">总价值</div>
              </div>
            </div>
            
            <div className="asset-legend">
              {portfolioData.assets.map(asset => (
                <div 
                  key={asset.id} 
                  className="legend-item"
                  onClick={() => handleAssetSelect(asset)}
                >
                  <div className="legend-color" style={{backgroundColor: asset.color}}></div>
                  <div className="legend-info">
                    <div className="asset-name">{asset.name}</div>
                    <div className="asset-percentage">
                      {((asset.amount / portfolioData.totalValue) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 资产详情列表 */}
      <section className="asset-list">
        <div className="container">
          <h2 className="section-title">资产详情</h2>
          <div className="assets-grid">
            {portfolioData.assets.map(asset => (
              <div 
                key={asset.id} 
                className="asset-card"
                onClick={() => handleAssetSelect(asset)}
              >
                <div className="asset-header">
                  <div className="asset-icon" style={{backgroundColor: asset.color}}>
                    {asset.name.charAt(0)}
                  </div>
                  <div className="asset-info">
                    <h3 className="asset-name">{asset.name}</h3>
                    <span className="asset-type">{asset.type}</span>
                  </div>
                </div>
                
                <div className="asset-stats">
                  <div className="stat-row">
                    <span>当前价值:</span>
                    <span className="stat-value">${asset.currentValue.toLocaleString()}</span>
                  </div>
                  <div className="stat-row">
                    <span>投资份额:</span>
                    <span className="stat-value">{asset.shares}份</span>
                  </div>
                  <div className="stat-row">
                    <span>收益率:</span>
                    <span className={`stat-value ${asset.returnRate >= 0 ? 'positive' : 'negative'}`}>
                      {asset.returnRate >= 0 ? '+' : ''}{asset.returnRate}%
                    </span>
                  </div>
                </div>
                
                <div className="asset-actions">
                  <button className="action-btn primary">查看详情</button>
                  <button 
                    className="action-btn secondary"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleAddInvestment(asset.id, 100)
                    }}
                  >
                    追加投资
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 性能图表 */}
      <section className="performance-chart">
        <div className="container">
          <h2 className="section-title">投资组合表现</h2>
          <div className="chart-container">
            <div className="chart">
              {performanceData.map((point, index) => (
                <div
                  key={index}
                  className="chart-point"
                  style={{
                    left: `${(index / (performanceData.length - 1)) * 100}%`,
                    bottom: `${((point.value - 9000) / 4000) * 100}%`
                  }}
                ></div>
              ))}
            </div>
            <div className="chart-labels">
              <div className="chart-label">${Math.min(...performanceData.map(p => p.value)).toLocaleString()}</div>
              <div className="chart-label">${Math.max(...performanceData.map(p => p.value)).toLocaleString()}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 资产详情模态框 */}
      {selectedAsset && (
        <div className="asset-modal">
          <div className="modal-content">
            <button 
              className="close-btn"
              onClick={() => setSelectedAsset(null)}
            >
              ×
            </button>
            
            <div className="modal-header">
              <div className="asset-icon large" style={{backgroundColor: selectedAsset.color}}>
                {selectedAsset.name.charAt(0)}
              </div>
              <div className="modal-title">
                <h2>{selectedAsset.name}</h2>
                <span className="asset-type">{selectedAsset.type}</span>
              </div>
            </div>
            
            <div className="modal-stats">
              <div className="modal-stat">
                <div className="stat-label">当前价值</div>
                <div className="stat-value">${selectedAsset.currentValue.toLocaleString()}</div>
              </div>
              <div className="modal-stat">
                <div className="stat-label">投资金额</div>
                <div className="stat-value">${selectedAsset.amount.toLocaleString()}</div>
              </div>
              <div className="modal-stat">
                <div className="stat-label">持有份额</div>
                <div className="stat-value">{selectedAsset.shares}份</div>
              </div>
              <div className="modal-stat">
                <div className="stat-label">收益率</div>
                <div className={`stat-value ${selectedAsset.returnRate >= 0 ? 'positive' : 'negative'}`}>
                  {selectedAsset.returnRate >= 0 ? '+' : ''}{selectedAsset.returnRate}%
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button className="modal-btn primary">交易记录</button>
              <button className="modal-btn secondary">资产分析</button>
              <button 
                className="modal-btn accent"
                onClick={() => handleAddInvestment(selectedAsset.id, 100)}
              >
                追加投资
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PortfolioPage