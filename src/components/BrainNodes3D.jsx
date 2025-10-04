import React, { useRef, useMemo, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const BrainNodes3D = ({ isVisible }) => {
  const groupRef = useRef()
  const linesRef = useRef([])
  const { scene } = useThree()
  const [nodes, setNodes] = useState([])
  
  // 创建AI因子节点
  const createNodes = useMemo(() => {
    const nodeCount = 8
    const radius = 3
    const nodes = []
    
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      const z = (Math.random() - 0.5) * 2
      
      nodes.push({
        position: [x, y, z],
        color: i % 3 === 0 ? 0xd4af37 : i % 3 === 1 ? 0xc3272b : 0x00f6ff,
        size: 0.3 + Math.random() * 0.2,
        speed: 0.5 + Math.random() * 0.5,
        pulseSpeed: 1 + Math.random() * 2
      })
    }
    
    return nodes
  }, [])

  // 创建节点间的连线
  const createConnections = useMemo(() => {
    const connections = []
    
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        // 随机决定是否连接
        if (Math.random() > 0.7) {
          connections.push({
            from: i,
            to: j,
            pulsePhase: Math.random() * Math.PI * 2
          })
        }
      }
    }
    
    return connections
  }, [nodes])

  useEffect(() => {
    setNodes(createNodes)
  }, [createNodes])

  // 动画帧
  useFrame((state, delta) => {
    if (!groupRef.current || !isVisible) return
    
    const time = state.clock.getElapsedTime()
    
    // 整体旋转
    groupRef.current.rotation.y = time * 0.1
    groupRef.current.rotation.x = Math.sin(time * 0.05) * 0.1
    
    // 更新节点脉动效果
    groupRef.current.children.forEach((child, index) => {
      if (child.isMesh) {
        const node = nodes[index]
        if (node) {
          // 脉动缩放
          const pulse = Math.sin(time * node.pulseSpeed) * 0.1 + 1
          child.scale.setScalar(pulse)
          
          // 轻微浮动
          child.position.y += Math.sin(time * node.speed + index) * 0.01
        }
      }
    })
    
    // 更新连线脉冲效果
    linesRef.current.forEach((line, index) => {
      if (line) {
        const connection = createConnections[index]
        if (connection) {
          const pulseIntensity = (Math.sin(time * 3 + connection.pulsePhase) + 1) * 0.5
          line.material.opacity = 0.3 + pulseIntensity * 0.7
          line.material.color.setHSL(0.6, 0.8, 0.5 + pulseIntensity * 0.3)
        }
      }
    })
  })

  if (!isVisible) return null

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color={0x00f6ff} />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color={0xd4af37} />
      
      {/* 渲染节点 */}
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position}>
          <sphereGeometry args={[node.size, 16, 16]} />
          <meshStandardMaterial 
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
      
      {/* 渲染连线 */}
      {createConnections.map((connection, index) => {
        const fromNode = nodes[connection.from]
        const toNode = nodes[connection.to]
        
        if (!fromNode || !toNode) return null
        
        const fromPos = new THREE.Vector3(...fromNode.position)
        const toPos = new THREE.Vector3(...toNode.position)
        const direction = new THREE.Vector3().subVectors(toPos, fromPos)
        const distance = direction.length()
        const center = new THREE.Vector3().addVectors(fromPos, toPos).multiplyScalar(0.5)
        
        return (
          <mesh key={index} position={center} ref={ref => linesRef.current[index] = ref}>
            <cylinderGeometry args={[0.02, 0.02, distance, 8]} />
            <meshStandardMaterial 
              color={0x00f6ff}
              emissive={0x00f6ff}
              emissiveIntensity={0.5}
              transparent
              opacity={0.3}
            />
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, distance, 8]} />
              <meshStandardMaterial 
                color={0x00f6ff}
                emissive={0x00f6ff}
                emissiveIntensity={0.5}
                transparent
                opacity={0.3}
              />
            </mesh>
          </mesh>
        )
      })}
    </group>
  )
}

export default BrainNodes3D