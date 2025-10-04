# AI-RWA 融合平台

一个融合人工智能与实物资产（Real World Assets）概念的现代化投资平台前端项目。

## 技术栈

- **前端框架**: React 18 + Vite
- **3D图形**: Three.js + React Three Fiber
- **数据可视化**: Chart.js
- **后端服务**: Supabase
- **样式**: CSS3 + 中国风配色方案
- **构建工具**: Vite

## 功能特性

### 🎨 视觉设计
- **中国风配色**: 采用传统红、金、青配色方案
- **WebGL粒子星空**: 支持鼠标移动视差交互
- **TRON风格网格**: 底部网格线扫描动画

### 🧠 3D交互
- **AI因子脑图**: Three.js实现的旋转3D节点网络
- **脉冲连线效果**: 节点间动态连线动画
- **性能优化**: 视口内渲染，离开视口暂停

### 📊 数据可视化
- **投资者收益曲线**: Chart.js暗色主题折线图
- **渐变填充**: #00F6FF至透明渐变效果
- **交互提示**: 鼠标悬停显示十字参考线和辉光数值

## 项目结构

```
src/
├── components/           # React组件
│   ├── ParticleBackground.jsx    # WebGL粒子星空
│   ├── GridAnimation.jsx         # TRON网格动画
│   ├── BrainNodes3D.jsx          # 3D脑图节点
│   ├── InvestmentChart.jsx       # 收益曲线图表
│   ├── Header.jsx                # 页面头部
│   └── *.css                     # 组件样式
├── config/
│   └── supabase.js       # Supabase配置
├── App.jsx              # 主应用组件
├── App.css              # 主应用样式
├── main.jsx             # 应用入口
└── index.css            # 全局样式
```

## 快速开始

### 环境要求

- Node.js 16+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 为 `.env` 并配置你的Supabase信息：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看应用。

### 构建生产版本

```bash
npm run build
```

## Supabase 后端配置

### 数据库表结构示例

创建以下表结构来支持完整功能：

```sql
-- 投资者表
CREATE TABLE investors (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 投资组合表
CREATE TABLE portfolios (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    investor_id UUID REFERENCES investors(id),
    name TEXT NOT NULL,
    returns_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- AI策略表
CREATE TABLE ai_strategies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    performance_metrics JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- RWA资产表
CREATE TABLE rwa_assets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    market_cap DECIMAL,
    performance_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);
```

## 自定义配置

### 修改配色方案

在 `src/index.css` 中修改CSS变量：

```css
:root {
  --primary-red: #你的红色值;
  --primary-gold: #你的金色值;
  --accent-blue: #你的青色值;
  /* ...其他变量 */
}
```

### 调整3D效果

在对应的组件文件中修改Three.js参数：

- `ParticleBackground.jsx`: 粒子数量、大小、运动参数
- `BrainNodes3D.jsx`: 节点数量、大小、连线逻辑

### 修改数据源

在 `InvestmentChart.jsx` 中替换数据生成逻辑，或连接到真实API。

## 性能优化

- **按需渲染**: 3D组件仅在视口内激活
- **资源懒加载**: 图片和模型按需加载
- **代码分割**: Vite自动代码分割优化
- **GPU加速**: WebGL和CSS transform硬件加速

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request来改进这个项目。