import React from 'react'
import './Header.css'

const Header = ({ onNavClick, currentSection }) => {
  const handleNavClick = (section, event) => {
    event.preventDefault()
    if (onNavClick) {
      onNavClick(section)
    }
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1 className="logo-text">
            <span className="logo-ai">AI</span>
            <span className="logo-rwa">RWA</span>
            <span className="logo-fusion">融合平台</span>
          </h1>
          <div className="logo-subtitle">智能资产 · 未来投资</div>
        </div>
        
        <nav className="navigation">
          <ul className="nav-list">
            <li className="nav-item">
              <a 
                href="#home" 
                className={`nav-link ${currentSection === 'home' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('home', e)}
              >
                首页
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#ai" 
                className={`nav-link ${currentSection === 'ai' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('ai', e)}
              >
                AI策略
              </a>
            </li>
            <li className="nav-item dropdown">
              <a 
                href="#rwa" 
                className={`nav-link ${currentSection.startsWith('rwa-') ? 'active' : ''}`}
                onClick={(e) => handleNavClick('rwa-gold', e)}
              >
                实物资产
                <span className="dropdown-arrow">▼</span>
              </a>
              <ul className="dropdown-menu">
                <li className="dropdown-item">
                  <a 
                    href="#rwa-gold" 
                    className={`dropdown-link ${currentSection === 'rwa-gold' ? 'active' : ''}`}
                    onClick={(e) => handleNavClick('rwa-gold', e)}
                  >
                    黄金RWA资产
                  </a>
                </li>
                <li className="dropdown-item">
                  <a 
                    href="#rwa-hotel" 
                    className={`dropdown-link ${currentSection === 'rwa-hotel' ? 'active' : ''}`}
                    onClick={(e) => handleNavClick('rwa-hotel', e)}
                  >
                    酒店RWA资产
                  </a>
                </li>
                <li className="dropdown-item">
                  <a 
                    href="#rwa-realestate" 
                    className={`dropdown-link ${currentSection === 'rwa-realestate' ? 'active' : ''}`}
                    onClick={(e) => handleNavClick('rwa-realestate', e)}
                  >
                    RWA商业地产
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a 
                href="#investment" 
                className={`nav-link ${currentSection === 'investment' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('investment', e)}
              >
                投资组合
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#team" 
                className={`nav-link ${currentSection === 'team' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('team', e)}
              >
                我的团队
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#about" 
                className={`nav-link ${currentSection === 'about' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('about', e)}
              >
                关于我们
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#support" 
                className={`nav-link ${currentSection === 'support' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('support', e)}
              >
                客服支持
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <button 
            className="login-btn"
            onClick={(e) => handleNavClick('auth', e)}
          >
            登录
          </button>
          <button 
            className="register-btn"
            onClick={(e) => handleNavClick('auth', e)}
          >
            注册
          </button>
        </div>
      </div>
      
      {/* 装饰性元素 */}
      <div className="header-decoration">
        <div className="decoration-line line-1"></div>
        <div className="decoration-line line-2"></div>
        <div className="decoration-dot dot-1"></div>
        <div className="decoration-dot dot-2"></div>
      </div>
    </header>
  )
}

export default Header