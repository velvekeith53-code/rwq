# AI-RWA 融合平台设计指南

## Figma 设计规范

### 配色方案（中国风）

**主色调：**
- 红色 (Primary Red): `#c3272b` - 传统中国红，象征吉祥
- 金色 (Primary Gold): `#d4af37` - 富贵金色，代表财富
- 青色 (Accent Blue): `#00f6ff` - 科技青色，体现现代感

**辅助色：**
- 深色背景: `#0a0a0a`
- 卡片背景: `#1a1a1a`
- 文字主色: `#e0e0e0`
- 文字辅色: `#a0a0a0`

### 字体规范

**中文字体：**
- 主要字体: Microsoft YaHei (微软雅黑)
- 备用字体: PingFang SC, Helvetica Neue

**字号层级：**
- H1: 2.5rem (40px) - 主标题
- H2: 2rem (32px) - 章节标题  
- H3: 1.5rem (24px) - 子标题
- 正文: 1rem (16px) - 主要内容
- 小字: 0.875rem (14px) - 辅助信息

### 布局规范

**网格系统：**
- 最大宽度: 1400px
- 栅格列数: 12列
- 间距: 2rem (32px)
- 内边距: 2rem (32px)

**响应式断点：**
- 桌面: > 1024px
- 平板: 768px - 1024px  
- 手机: < 768px

## 组件设计规范

### 1. 头部导航 (Header)
- 高度: 80px
- 背景: 半透明深色 (rgba(10,10,10,0.9))
- 模糊效果: backdrop-filter: blur(10px)
- 边框: 底部1px金色边框

### 2. 3D脑图节点 (Brain Nodes)
- 节点数量: 8个
- 节点颜色: 红/金/青交替
- 连线效果: 脉冲式发光连线
- 动画: 旋转 + 脉动 + 浮动

### 3. 收益曲线图表 (Investment Chart)
- 主题: 暗色主题
- 线条: 3px青色实线
- 填充: 青色到透明渐变
- 交互: 十字参考线 + 辉光提示

### 4. 背景特效
- **粒子星空**: WebGL实现的3D粒子系统
- **网格扫描**: TRON风格网格线动画
- **视差效果**: 鼠标移动产生视差交互

## Figma 设计要点

### 图层组织
```
AI-RWA Design
├── 🎨 Style Guide
│   ├── Colors
│   ├── Typography  
│   └── Effects
├── 📱 Components
│   ├── Header
│   ├── Brain Nodes
│   ├── Chart
│   └── Background
├── 🖥️ Pages
│   ├── Homepage
│   └── Responsive Views
└── 🎬 Prototypes
    ├── Interactions
    └── Animations
```

### 交互设计

**鼠标悬停效果：**
- 导航链接: 底部线条生长动画
- 3D节点: 放大 + 发光增强
- 图表数据点: 辉光提示框

**滚动视差：**
- 背景粒子: 缓慢移动
- 前景内容: 正常滚动
- 3D场景: 根据视口激活/暂停

### 动画规范

**缓动函数：**
- 默认: ease-out
- 弹性: cubic-bezier(0.68, -0.55, 0.265, 1.55)
- 平滑: cubic-bezier(0.4, 0, 0.2, 1)

**动画时长：**
- 微交互: 0.3s
- 页面过渡: 0.8s  
- 复杂动画: 2-3s

## 技术实现参考

### WebGL 参数
```javascript
// 粒子系统
particleCount: 2000
particleSize: 0.05
movementSpeed: 0.1

// 3D场景
cameraPosition: [0, 0, 5]
rotationSpeed: 0.05
```

### CSS 特效
```css
/* 发光效果 */
.glow-effect {
  box-shadow: 0 0 20px currentColor;
  filter: drop-shadow(0 0 10px currentColor);
}

/* 渐变边框 */
.gradient-border {
  border: 1px solid;
  border-image: linear-gradient(45deg, #c3272b, #d4af37, #00f6ff) 1;
}
```

## 设计资源

### Icon 图标
- 使用线性图标风格
- 颜色: 金色或青色
- 大小: 24px × 24px

### 图片素材
- 背景: 抽象科技纹理
- 装饰: 中国传统纹样
- 3D模型: 简约几何形状

### 动效参考
- Lottie动画: 加载状态、成功提示
- CSS动画: 过渡效果、微交互
- WebGL动画: 复杂3D效果

## 设计交付物

1. **Figma文件**: 包含所有页面和组件
2. **设计规范文档**: 本指南的详细版本  
3. **资源包**: 图标、图片、字体文件
4. **交互原型**: 可点击的演示原型
5. **开发标注**: 精确的尺寸和样式标注

---

*此设计指南将帮助您在Figma中创建与代码实现完美匹配的UI设计。*