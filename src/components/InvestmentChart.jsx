import React, { useRef, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'react-chartjs-2'

// 注册Chart.js组件
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const InvestmentChart = () => {
  const chartRef = useRef()

  // 生成随机收益数据（2020-2025年月度数据）
  const generateInvestmentData = () => {
    const months = []
    const returns = []
    let currentReturn = 100 // 起始值100%
    
    // 生成2020年1月到2025年12月的数据
    for (let year = 2020; year <= 2025; year++) {
      for (let month = 1; month <= 12; month++) {
        months.push(`${year}-${month.toString().padStart(2, '0')}`)
        
        // 随机收益率（-5% 到 +8%）
        const monthlyReturn = (Math.random() * 13 - 5) / 100
        currentReturn = currentReturn * (1 + monthlyReturn)
        returns.push(currentReturn)
      }
    }
    
    return { months, returns }
  }

  const { months, returns } = generateInvestmentData()

  const chartData = {
    labels: months,
    datasets: [
      {
        label: '累计收益率',
        data: returns,
        borderColor: '#00F6FF',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx
          const gradient = ctx.createLinearGradient(0, 0, 0, 400)
          gradient.addColorStop(0, 'rgba(0, 246, 255, 0.3)')
          gradient.addColorStop(1, 'rgba(0, 246, 255, 0)')
          return gradient
        },
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#00F6FF',
        pointBorderColor: '#000',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#FFFFFF',
        pointHoverBorderColor: '#00F6FF',
        pointHoverBorderWidth: 3
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#00F6FF',
        bodyColor: '#FFFFFF',
        borderColor: '#00F6FF',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function(context) {
            const value = context.parsed.y
            const returnPercentage = ((value - 100) / 100 * 100).toFixed(2)
            return `累计收益: ${returnPercentage}%`
          },
          title: function(context) {
            return `时间: ${context[0].label}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          borderDash: [5, 5]
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          maxTicksLimit: 6,
          callback: function(value, index) {
            // 只显示年份标签
            const label = this.getLabelForValue(value)
            if (label.endsWith('-01')) {
              return label.split('-')[0]
            }
            return ''
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          borderDash: [5, 5]
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          callback: function(value) {
            const returnPercentage = ((value - 100) / 100 * 100).toFixed(0)
            return `${returnPercentage}%`
          }
        }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
    elements: {
      line: {
        borderWidth: 3
      },
      point: {
        hoverBorderWidth: 3
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeOutQuart'
    }
  }

  // 添加十字参考线效果
  useEffect(() => {
    const chart = chartRef.current
    if (!chart || !chart.canvas) return

    const handleHover = (event) => {
      const chartInstance = chart
      if (chartInstance && chartInstance.canvas) {
        chartInstance.canvas.style.cursor = 'crosshair'
      }
    }

    const handleLeave = (event) => {
      const chartInstance = chart
      if (chartInstance && chartInstance.canvas) {
        chartInstance.canvas.style.cursor = 'default'
      }
    }

    const canvas = chart.canvas
    canvas.addEventListener('mousemove', handleHover)
    canvas.addEventListener('mouseleave', handleLeave)

    return () => {
      if (canvas) {
        canvas.removeEventListener('mousemove', handleHover)
        canvas.removeEventListener('mouseleave', handleLeave)
      }
    }
  }, [])

  return (
    <div className="chart-wrapper">
      <Line 
        ref={chartRef}
        data={chartData} 
        options={chartOptions}
      />
    </div>
  )
}

export default InvestmentChart