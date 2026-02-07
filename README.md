# 代理软件选择指南

一个简洁易用的代理软件选择引导网站，通过逐步问答的方式为用户推荐最适合的代理软件。

## 功能特点

- 🎯 **智能推荐**: 根据设备类型、操作系统、使用场景和经验水平推荐合适的软件
- 📱 **多平台支持**: 支持 iOS、Android、Windows、macOS、Linux
- 🔄 **逐步引导**: 用户友好的分步选择流程
- 📱 **响应式设计**: 完美适配手机和电脑屏幕
- 🚀 **易于部署**: 支持 GitHub Pages 和 Cloudflare Pages

## 支持的软件推荐

### 移动端
- **iOS**: Shadowrocket, Quantumult X
- **Android**: Clash for Android, v2rayNG

### 桌面端
- **Windows**: Clash for Windows, v2rayN
- **macOS**: ClashX, V2RayU
- **Linux**: Clash, v2ray-core

## 本地运行

1. 克隆或下载项目文件
2. 在项目目录中打开 `index.html` 文件
3. 或使用本地服务器：
   ```bash
   # 使用 Python
   python -m http.server 8000
   
   # 使用 Node.js
   npx http-server
   ```

## 部署到 GitHub Pages

1. 将项目上传到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择 `main` 分支作为源
4. 访问 `https://username.github.io/repository-name`

## 部署到 Cloudflare Pages

1. 将项目上传到 GitHub 仓库
2. 登录 Cloudflare Dashboard
3. 选择 Pages > 创建项目 > 连接到 Git
4. 选择你的仓库
5. 构建设置保持默认（静态网站）
6. 部署完成后获得 `.pages.dev` 域名

## 项目结构

```
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互逻辑
└── README.md       # 说明文档
```

## 自定义配置

### 添加新的软件推荐

在 `script.js` 文件的 `recommendations` 对象中添加新的推荐：

```javascript
'recommendation_key': {
    name: '软件名称',
    description: '软件描述',
    features: ['特性1', '特性2'],
    downloadUrl: '下载链接'
}
```

### 修改选择流程

在 `script.js` 文件的 `steps` 数组中修改或添加新的步骤：

```javascript
{
    id: 'step_id',
    title: '步骤标题',
    description: '步骤描述',
    options: [
        {
            id: 'option_id',
            title: '选项标题',
            description: '选项描述'
        }
    ]
}
```

## 技术栈

- HTML5
- CSS3 (现代样式和动画)
- Vanilla JavaScript (无依赖)
- 响应式设计

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
