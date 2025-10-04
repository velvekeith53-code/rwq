import React, { useRef, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import ParticleBackground from './components/ParticleBackground'
import GridAnimation from './components/GridAnimation'
import BrainNodes3D from './components/BrainNodes3D'
import InvestmentChart from './components/InvestmentChart'
import Header from './components/Header'
import HomePage from './components/HomePage'
import AIPage from './components/AIPage'
import GoldRWAPage from './components/GoldRWAPage'
import HotelRWAPage from './components/HotelRWAPage'
import RealEstateRWAPage from './components/RealEstateRWAPage'
import PortfolioPage from './components/PortfolioPage'
import AboutPage from './components/AboutPage'
import AuthPage from './components/AuthPage'
import SupportPage from './components/SupportPage'
import TeamPage from './components/TeamPage'
import PWAPrompt from './components/PWAPrompt'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSection, setCurrentSection] = useState('home')
  const appRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    if (appRef.current) {
      observer.observe(appRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // 处理导航点击
  const handleNavClick = (section) => {
    setCurrentSection(section)
    // 滚动到对应区域
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const renderContent = () => {
    switch (currentSection) {
      case 'home':
        return <HomePage />
      case 'ai':
        return <AIPage />
      case 'rwa-gold':
        return <GoldRWAPage />
      case 'rwa-hotel':
        return <HotelRWAPage />
      case 'rwa-realestate':
        return <RealEstateRWAPage />
      case 'investment':
        return <PortfolioPage />
      case 'rwa':
        // RWA页面显示默认内容
        return (
          <div className="default-content">
            <div className="main-content">
              {/* 3D脑图节点区域 */}
              <section className="brain-section">
                <h2 className="section-title">AI智能因子网络</h2>
                <div className="brain-container">
                  <Canvas camera={{ position: [0, 0, 8] }}>
                    <BrainNodes3D isVisible={isVisible} />
                  </Canvas>
                </div>
              </section>

              {/* 投资数据可视化区域 */}
              <section className="chart-section">
                <h2 className="section-title">投资者收益表现</h2>
                <div className="chart-container">
                  <InvestmentChart />
                </div>
              </section>
            </div>
          </div>
        )
      case 'about':
        return <AboutPage />
      case 'auth':
        return <AuthPage />
      case 'support':
        return <SupportPage />
      case 'team':
        return <TeamPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="app" ref={appRef}>
      {/* WebGL粒子星空背景 */}
      <div className="background-container">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ParticleBackground isVisible={isVisible} />
        </Canvas>
      </div>

      {/* TRON风格网格线动画 */}
      <GridAnimation />

      {/* 主要内容区域 */}
      <div className="content">
        <Header onNavClick={handleNavClick} currentSection={currentSection} />
        {renderContent()}
      </div>
      <PWAPrompt />
    </div>
  )
}

export default App