import React from 'react'
import './AboutPage.css'

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* 公司简介 */}
      <section className="company-intro">
        <div className="container">
          <div className="intro-content">
            <h1 className="intro-title">关于我们</h1>
            <p className="intro-subtitle">
              引领AI与实物资产融合的投资新纪元
            </p>
            <div className="intro-text">
              <p>
                AI-RWA融合平台是一家专注于人工智能与实物资产投资相结合的创新金融科技公司。
                我们致力于通过先进的AI技术，为投资者提供智能化、透明化、安全化的实物资产投资解决方案。
              </p>
              <p>
                成立于2023年，我们汇聚了来自金融科技、人工智能、区块链等领域的顶尖人才，
                构建了业界领先的AI投资分析系统和实物资产数字化平台。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 公司使命 */}
      <section className="company-mission">
        <div className="container">
          <h2 className="section-title">我们的使命</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3 className="mission-title">投资民主化</h3>
              <p className="mission-desc">
                让实物资产投资不再局限于高净值人群，通过数字化技术降低投资门槛，
                让更多投资者能够参与优质实物资产的投资机会。
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🤖</div>
              <h3 className="mission-title">AI赋能</h3>
              <p className="mission-desc">
                运用人工智能技术深度分析市场数据，为投资者提供科学的投资决策支持，
                实现投资过程的智能化和自动化。
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🔒</div>
              <h3 className="mission-title">安全保障</h3>
              <p className="mission-desc">
                通过区块链技术确保资产透明度和交易安全性，
                建立多重风控体系，保障投资者资金安全。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 核心团队 */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">核心团队</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">张</div>
              <h3 className="member-name">张明</h3>
              <p className="member-position">创始人 & CEO</p>
              <p className="member-desc">
                前蚂蚁金服高级技术专家，15年金融科技经验，
                专注于AI在金融领域的应用创新。
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">李</div>
              <h3 className="member-name">李华</h3>
              <p className="member-position">CTO</p>
              <p className="member-desc">
                前腾讯云AI实验室负责人，在深度学习和区块链技术方面有深厚造诣。
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">王</div>
              <h3 className="member-name">王强</h3>
              <p className="member-position">CFO</p>
              <p className="member-desc">
                前高盛投资银行部副总裁，拥有丰富的资产管理和风险控制经验。
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">陈</div>
              <h3 className="member-name">陈静</h3>
              <p className="member-position">COO</p>
              <p className="member-desc">
                前京东数科运营总监，擅长平台运营和用户体验优化。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">发展历程</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">2023.01</div>
              <div className="timeline-content">
                <h3 className="timeline-title">公司成立</h3>
                <p className="timeline-desc">
                  AI-RWA融合平台正式成立，获得天使轮融资
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2023.06</div>
              <div className="timeline-content">
                <h3 className="timeline-title">技术平台上线</h3>
                <p className="timeline-desc">
                  首个AI投资分析系统和实物资产数字化平台正式上线
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2023.12</div>
              <div className="timeline-content">
                <h3 className="timeline-title">用户突破</h3>
                <p className="timeline-desc">
                  平台注册用户突破10,000人，管理资产规模达到5亿元
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2024.06</div>
              <div className="timeline-content">
                <h3 className="timeline-title">战略合作</h3>
                <p className="timeline-desc">
                  与多家金融机构达成战略合作，拓展资产类别和服务范围
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  )
}

export default AboutPage