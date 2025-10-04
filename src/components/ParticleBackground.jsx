import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const ParticleBackground = ({ isVisible }) => {
  const pointsRef = useRef()
  const mouseRef = useRef({ x: 0, y: 0 })

  // 创建粒子几何体
  const particles = useMemo(() => {
    const count = 2000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      // 随机位置
      const i3 = i * 3
      const radius = 10 + Math.random() * 20
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos((Math.random() * 2) - 1)
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi)
      
      // 中国风配色：金色、红色、蓝色
      const colorChoices = [
        new THREE.Color(0xd4af37), // 金色
        new THREE.Color(0xc3272b), // 红色
        new THREE.Color(0x00f6ff)  // 青色
      ]
      const color = colorChoices[Math.floor(Math.random() * colorChoices.length)]
      
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
    }
    
    return { positions, colors }
  }, [])

  // 鼠标移动交互
  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // 动画帧
  useFrame((state, delta) => {
    if (!pointsRef.current || !isVisible) return
    
    const time = state.clock.getElapsedTime()
    
    // 粒子旋转和视差效果
    pointsRef.current.rotation.x = time * 0.05 + mouseRef.current.y * 0.1
    pointsRef.current.rotation.y = time * 0.03 + mouseRef.current.x * 0.1
    
    // 粒子脉动效果
    const scale = 1 + Math.sin(time * 0.5) * 0.1
    pointsRef.current.scale.setScalar(scale)
    
    // 颜色变化
    const material = pointsRef.current.material
    const hue = (time * 0.01) % 1
    material.color.setHSL(hue, 0.7, 0.5)
  })

  if (!isVisible) return null

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particles.positions}
            count={particles.positions.length / 3}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={particles.colors}
            count={particles.colors.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      
      {/* 环境光 */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color={0x00f6ff} />
    </group>
  )
}

export default ParticleBackground