# AI-RWA 网站部署指南

## 📋 项目概述

这是一个基于React + Vite构建的AI与RWA融合平台，已完全支持PWA（渐进式Web应用）功能。

## 🚀 Netlify 部署流程

### 第一步：准备部署

1. **构建生产版本**
```bash
npm run build
```

2. **验证构建结果**
```bash
npm run preview
```

### 第二步：Netlify部署

#### 方法一：拖拽部署（最简单）
1. 访问 [netlify.com](https://netlify.com)
2. 注册/登录账号
3. 将 `dist` 文件夹拖拽到部署区域
4. 等待部署完成

#### 方法二：Git集成部署
1. 将代码推送到GitHub/GitLab
2. 在Netlify中连接Git仓库
3. 配置构建设置：
   - 构建命令：`npm run build`
   - 发布目录：`dist`
4. 启用自动部署

#### 方法三：Netlify CLI部署
```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 登录Netlify
netlify login

# 初始化项目
netlify init

# 部署
netlify deploy --prod
```

## 🔧 PWA功能验证

部署完成后，请验证以下PWA功能：

### 1. Manifest验证
- 打开浏览器开发者工具 → Application → Manifest
- 确认所有字段正确显示

### 2. Service Worker验证
- 开发者工具 → Application → Service Workers
- 确认Service Worker已注册

### 3. PWA安装测试
- 在Chrome浏览器中，点击地址栏右侧的安装图标
- 或在移动端浏览器菜单中选择"添加到主屏幕"

## ⚙️ 环境配置

### 生产环境变量
在Netlify中设置环境变量：
- `VITE_SUPABASE_URL` - Supabase生产环境URL
- `VITE_SUPABASE_ANON_KEY` - Supabase生产环境密钥

### 自定义域名
1. 在Netlify控制台添加自定义域名
2. 配置DNS解析
3. 启用HTTPS（自动）

## 📊 性能优化

### 1. 缓存策略
- 静态资源：长期缓存
- HTML文件：短期缓存
- Service Worker：智能缓存

### 2. CDN优化
- Netlify自动提供全球CDN
- 启用图片优化
- 配置Gzip压缩

### 3. 监控和分析
- 集成Google Analytics
- 使用Netlify Analytics
- 配置性能监控

## 🔒 安全配置

### 1. HTTPS强制
- Netlify自动提供SSL证书
- 强制HTTPS重定向

### 2. 安全头信息
- 已配置在 `netlify.toml` 中
- 包括CSP、XSS防护等

### 3. 环境安全
- 敏感信息使用环境变量
- 定期更新依赖

## 🐛 故障排除

### 常见问题

#### 1. 构建失败
```bash
# 清理缓存
npm run clean
# 重新安装依赖
npm install
# 重新构建
npm run build
```

#### 2. PWA功能异常
- 检查manifest.json路径
- 验证图标文件存在
- 确认HTTPS已启用

#### 3. 路由问题
- 确保Netlify重定向配置正确
- 验证SPA路由处理

### 日志查看
在Netlify控制台查看：
- 构建日志
- 函数日志
- 访问日志

## 📈 后续维护

### 1. 自动部署
- 配置GitHub Actions
- 设置自动测试
- 启用部署预览

### 2. 版本管理
- 使用语义化版本
- 创建发布分支
- 维护更新日志

### 3. 性能监控
- 定期进行性能测试
- 监控核心指标
- 优化加载速度

## 🌟 最佳实践

1. **定期更新依赖**：保持安全性和性能
2. **监控错误率**：及时发现并修复问题
3. **备份配置**：保存重要的环境配置
4. **文档维护**：保持部署文档更新

## 📞 技术支持

如有部署问题，请参考：
- [Netlify官方文档](https://docs.netlify.com/)
- [Vite PWA插件文档](https://vite-pwa-org.netlify.app/)
- 项目GitHub Issues

---

**部署状态检查清单** ✅
- [ ] 生产构建成功
- [ ] Netlify部署完成
- [ ] 自定义域名配置
- [ ] HTTPS证书生效
- [ ] PWA功能验证
- [ ] 性能测试通过
- [ ] 监控配置完成