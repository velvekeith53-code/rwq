import React, { useState } from 'react'
import './TeamPage.css'

const TeamPage = () => {
  // 模拟数据
  const [teamData, setTeamData] = useState({
    totalEarnings: 12580.50,
    teamLevel: '黄金合伙人',
    teamProgress: {
      current: 85000,
      target: 100000,
      percentage: 85
    },
    directActivation: {
      activated: 15,
      target: 20,
      percentage: 75
    },
    teamMembers: [
      { id: 1, name: '张三', level: '一级', status: '活跃', earnings: 3200.00, joinDate: '2024-01-15' },
      { id: 2, name: '李四', level: '一级', status: '活跃', earnings: 2800.50, joinDate: '2024-02-03' },
      { id: 3, name: '王五', level: '二级', status: '活跃', earnings: 1500.00, joinDate: '2024-02-20' },
      { id: 4, name: '赵六', level: '一级', status: '待激活', earnings: 0, joinDate: '2024-03-10' },
      { id: 5, name: '钱七', level: '三级', status: '活跃', earnings: 800.25, joinDate: '2024-03-15' }
    ],
    levelBenefits: [
      { level: '普通会员', requirement: '直推5人', commission: '10%', benefits: ['基础佣金'] },
      { level: '白银合伙人', requirement: '团队业绩5万', commission: '15%', benefits: ['基础佣金', '团队奖励'] },
      { level: '黄金合伙人', requirement: '团队业绩10万', commission: '20%', benefits: ['基础佣金', '团队奖励', '管理津贴'] },
      { level: '钻石合伙人', requirement: '团队业绩30万', commission: '25%', benefits: ['基础佣金', '团队奖励', '管理津贴', '分红权益'] }
    ]
  })

  const getStatusColor = (status) => {
    switch (status) {
      case '活跃': return '#00ff88'
      case '待激活': return '#ffaa00'
      case '休眠': return '#ff4444'
      default: return '#b0b0b0'
    }
  }

  const getLevelColor = (level) => {
    switch (level) {
      case '一级': return '#00ffff'
      case '二级': return '#ffaa00'
      case '三级': return '#ff4444'
      default: return '#b0b0b0'
    }
  }

  return (
    <div className="team-page">
      <div className="team-container">
        {/* 页面标题 */}
        <div className="team-header">
          <h1 className="team-title">我的团队</h1>
          <p className="team-subtitle">三级分销系统 · 团队共赢</p>
        </div>

        {/* 核心数据卡片 - 横向排列 */}
        <div className="team-stats-grid">
          {/* 我的推荐总收益 */}
          <div className="stat-card earnings-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3 className="stat-title">推荐总收益</h3>
              <div className="stat-value">¥{teamData.totalEarnings.toLocaleString()}</div>
              <div className="stat-trend">
                <span className="trend-up">↑ 12.5%</span>
                <span className="trend-period">本月增长</span>
              </div>
            </div>
          </div>

          {/* 我的团队等级 */}
          <div className="stat-card level-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-content">
              <h3 className="stat-title">团队等级</h3>
              <div className="stat-value">{teamData.teamLevel}</div>
              <div className="level-badge">
                <span className="badge-text">佣金比例: 20%</span>
              </div>
            </div>
          </div>

          {/* 团队业绩进度 */}
          <div className="stat-card progress-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3 className="stat-title">团队业绩</h3>
              <div className="progress-info">
                <div className="progress-numbers">
                  <span className="current">¥{teamData.teamProgress.current.toLocaleString()}</span>
                  <span className="target">/ ¥{teamData.teamProgress.target.toLocaleString()}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${teamData.teamProgress.percentage}%` }}
                  ></div>
                </div>
                <div className="progress-percentage">{teamData.teamProgress.percentage}%</div>
              </div>
            </div>
          </div>

          {/* 直属激活人员进度 */}
          <div className="stat-card activation-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3 className="stat-title">直属激活</h3>
              <div className="activation-info">
                <div className="activation-numbers">
                  <span className="activated">{teamData.directActivation.activated}</span>
                  <span className="target">/ {teamData.directActivation.target}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${teamData.directActivation.percentage}%` }}
                  ></div>
                </div>
                <div className="activation-percentage">{teamData.directActivation.percentage}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* 团队详情及推荐总收益 */}
        <div className="team-details-section">
          <div className="section-header">
            <h2 className="section-title">团队详情</h2>
            <div className="section-actions">
              <button className="action-btn primary">邀请好友</button>
              <button className="action-btn secondary">导出数据</button>
            </div>
          </div>

          {/* 团队成员列表 */}
          <div className="team-members-table">
            <div className="table-header">
              <div className="col-name">成员信息</div>
              <div className="col-level">层级</div>
              <div className="col-status">状态</div>
              <div className="col-earnings">贡献收益</div>
              <div className="col-date">加入时间</div>
              <div className="col-actions">操作</div>
            </div>
            
            <div className="table-body">
              {teamData.teamMembers.map(member => (
                <div key={member.id} className="table-row">
                  <div className="col-name">
                    <div className="member-avatar">{member.name.charAt(0)}</div>
                    <div className="member-info">
                      <div className="member-name">{member.name}</div>
                      <div className="member-id">ID: {member.id}</div>
                    </div>
                  </div>
                  <div className="col-level">
                    <span 
                      className="level-tag" 
                      style={{ backgroundColor: getLevelColor(member.level) }}
                    >
                      {member.level}
                    </span>
                  </div>
                  <div className="col-status">
                    <span 
                      className="status-dot" 
                      style={{ backgroundColor: getStatusColor(member.status) }}
                    ></span>
                    {member.status}
                  </div>
                  <div className="col-earnings">
                    <span className="earnings-amount">
                      ¥{member.earnings.toLocaleString()}
                    </span>
                  </div>
                  <div className="col-date">{member.joinDate}</div>
                  <div className="col-actions">
                    <button className="action-link">查看</button>
                    <button className="action-link">联系</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 等级权益说明 */}
          <div className="level-benefits">
            <h3 className="benefits-title">等级权益说明</h3>
            <div className="benefits-grid">
              {teamData.levelBenefits.map((benefit, index) => (
                <div key={index} className="benefit-card">
                  <div className="benefit-header">
                    <h4 className="benefit-level">{benefit.level}</h4>
                    <div className="benefit-commission">{benefit.commission}</div>
                  </div>
                  <div className="benefit-requirement">
                    <span className="requirement-label">晋升要求:</span>
                    <span className="requirement-value">{benefit.requirement}</span>
                  </div>
                  <div className="benefit-list">
                    {benefit.benefits.map((item, idx) => (
                      <div key={idx} className="benefit-item">
                        <span className="benefit-dot">•</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 邀请分享区域 */}
        <div className="invite-section">
          <div className="invite-content">
            <h3 className="invite-title">邀请好友加入团队</h3>
            <p className="invite-desc">分享专属邀请链接，获得更多团队收益</p>
            <div className="invite-code">
              <span className="code-label">邀请码:</span>
              <span className="code-value">AIRWA2024TEAM</span>
              <button className="copy-btn">复制</button>
            </div>
            <div className="share-buttons">
              <button className="share-btn wechat">微信分享</button>
              <button className="share-btn qq">QQ分享</button>
              <button className="share-btn link">复制链接</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamPage