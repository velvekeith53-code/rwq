import React, { useEffect, useRef } from 'react'
import './GridAnimation.css'

const GridAnimation = () => {
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    // 创建网格线
    const createGridLines = () => {
      const gridSize = 50
      const gridWidth = window.innerWidth
      const gridHeight = window.innerHeight
      
      let gridHTML = ''
      
      // 垂直线
      for (let x = 0; x < gridWidth; x += gridSize) {
        gridHTML += `<div class="grid-line vertical" style="left: ${x}px;"></div>`
      }
      
      // 水平线
      for (let y = 0; y < gridHeight; y += gridSize) {
        gridHTML += `<div class="grid-line horizontal" style="top: ${y}px;"></div>`
      }
      
      grid.innerHTML = gridHTML
    }

    // 扫描动画
    const startScanAnimation = () => {
      const scanLine = document.createElement('div')
      scanLine.className = 'scan-line'
      grid.appendChild(scanLine)
      
      // 随机扫描方向
      const isHorizontal = Math.random() > 0.5
      const startPos = isHorizontal ? '-100px' : Math.random() * window.innerWidth + 'px'
      const endPos = isHorizontal ? window.innerHeight + 100 + 'px' : Math.random() * window.innerWidth + 'px'
      
      if (isHorizontal) {
        scanLine.style.top = startPos
        scanLine.style.left = '0'
        scanLine.style.width = '100%'
        scanLine.style.height = '2px'
        scanLine.style.animation = `scanHorizontal 3s ease-in-out infinite`
      } else {
        scanLine.style.left = startPos
        scanLine.style.top = '0'
        scanLine.style.width = '2px'
        scanLine.style.height = '100%'
        scanLine.style.animation = `scanVertical 3s ease-in-out infinite`
      }
      
      // 移除旧的扫描线
      setTimeout(() => {
        if (scanLine.parentNode) {
          scanLine.parentNode.removeChild(scanLine)
        }
      }, 3000)
    }

    createGridLines()
    
    // 窗口大小变化时重新创建网格
    const handleResize = () => {
      createGridLines()
    }
    
    window.addEventListener('resize', handleResize)
    
    // 定期启动扫描动画
    const scanInterval = setInterval(startScanAnimation, 2000)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      clearInterval(scanInterval)
    }
  }, [])

  return (
    <div 
      ref={gridRef} 
      className="grid-animation"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1
      }}
    />
  )
}

export default GridAnimation