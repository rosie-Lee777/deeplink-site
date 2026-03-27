# Deeplink 官网 — GitHub Pages 部署指南

> 本指南面向 Windows 零基础用户，按步骤操作即可将网站部署到公网。

---

## 📋 部署后的公网地址

```
https://你的GitHub用户名.github.io/deeplink-site/
```

例如 GitHub 用户名是 `zhangsan`，则访问地址为：
```
https://zhangsan.github.io/deeplink-site/
```

---

## 📁 项目文件结构

```
deeplink-site/
├── index.html              ← 首页（入口文件）
├── cases.html              ← 案例页
├── services.html           ← 服务页
├── about.html              ← 关于我们页
├── css/
│   └── style.css           ← 样式文件
├── js/
│   └── main.js             ← 功能脚本
├── config/
│   ├── content.js          ← 网站内容配置（改文案/图片在这里）
│   └── seo.js              ← SEO 配置
├── assets/
│   ├── logos/              ← 客户 Logo 图片
│   ├── cases/              ← 案例图片
│   ├── creators/           ← 达人封面图片
│   ├── icons/              ← 品牌图标
│   └── map/                ← 地图背景（可选）
├── update-guide.txt        ← 内容更新指南
└── deploy-readme.md        ← 本部署文档
```

---

## 🚀 首次部署步骤（完整版）

### 步骤 1：注册 GitHub 账号

1. 打开浏览器，访问 https://github.com
2. 点击右上角 **Sign up**，按提示填写用户名、邮箱、密码
3. 完成邮箱验证后即可使用
4. **记住你的用户名**，后面会用到

---

### 步骤 2：安装 Git（如果还没安装）

1. 打开浏览器，访问 https://git-scm.com/download/win
2. 下载并安装（全部默认选项，一路点 Next 即可）
3. 安装完成后，在桌面空白处 **右键** → 看到 **Open Git Bash Here** 说明安装成功

---

### 步骤 3：创建 GitHub 仓库

1. 登录 GitHub 后，点击右上角 **+** → **New repository**
2. 填写信息：
   - **Repository name**: `deeplink-site`
   - **Description**: `Deeplink 官网`（可选）
   - **Public** ✅（必须选公开，GitHub Pages 免费版需要公开仓库）
   - **不要** 勾选 "Add a README file"
3. 点击 **Create repository**
4. 创建成功后会看到一个页面，上面有仓库地址，类似：
   ```
   https://github.com/你的用户名/deeplink-site.git
   ```
   **复制这个地址**，后面要用

---

### 步骤 4：上传代码到 GitHub

1. 打开文件管理器，进入 `deeplink-site` 文件夹
2. 在文件夹空白处 **右键** → **Open Git Bash Here**
3. 在弹出的黑色终端窗口中，**逐行复制粘贴**以下命令（每输入一行按回车）：

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Initial commit: Deeplink website"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/你的用户名/deeplink-site.git
```

> ⚠️ **注意**：上面这行命令里的 `你的用户名` 要替换成你自己的 GitHub 用户名！

```bash
git push -u origin main
```

> 首次 push 时会弹出 GitHub 登录窗口，输入你的 GitHub 账号密码或授权即可。
> 如果提示输入密码，需要使用 **Personal Access Token** 而不是密码：
> - 打开 https://github.com/settings/tokens
> - 点击 **Generate new token (classic)**
> - 勾选 **repo** 权限
> - 生成后复制 token，粘贴到密码输入框中

上传成功后，刷新 GitHub 仓库页面，应该能看到所有文件。

---

### 步骤 5：开启 GitHub Pages

1. 打开你的仓库页面：`https://github.com/你的用户名/deeplink-site`
2. 点击顶部的 **Settings**（齿轮图标）
3. 左侧菜单找到 **Pages**，点击进入
4. 在 **Source** 部分：
   - **Branch** 选择 `main`
   - **Folder** 选择 `/ (root)`
   - 点击 **Save**
5. 等待 1-3 分钟，页面顶部会出现绿色提示：
   ```
   Your site is live at https://你的用户名.github.io/deeplink-site/
   ```
6. 点击链接即可访问你的公网网站！🎉

---

### 步骤 6：验证部署

打开部署后的网址，检查以下内容：

- [ ] 首页正常显示，黑色主题 + 白色胶囊导航栏
- [ ] 点击导航栏「案例」「服务」「关于我们」可以正常跳转
- [ ] 点击「预约会议」按钮弹出表单
- [ ] 表单填写并提交后显示成功提示
- [ ] 底部「中/En」语言切换正常
- [ ] 手机端打开网址，布局自适应正常
- [ ] 平台图标（TikTok/Instagram 等）正常显示

---

## 🔄 后续更新网站内容

修改了文件后，只需要 3 条命令就能重新部署：

1. 在 `deeplink-site` 文件夹 **右键** → **Open Git Bash Here**
2. 逐行输入：

```bash
git add .
```

```bash
git commit -m "Update website content"
```

```bash
git push
```

等待 1-2 分钟，刷新网址即可看到更新。

---

## 🌐 自定义域名（可选）

如果你有自己的域名（如 `www.deeplink.com`），可以绑定到 GitHub Pages：

### 步骤 1：在项目根目录创建 CNAME 文件

在 `deeplink-site` 文件夹中新建一个文件，文件名为 `CNAME`（没有后缀），内容为：

```
www.deeplink.com
```

### 步骤 2：配置域名 DNS

登录你的域名管理后台，添加以下 DNS 记录：

| 类型    | 主机记录 | 记录值                              |
|---------|----------|-------------------------------------|
| CNAME   | www      | 你的用户名.github.io               |
| A       | @        | 185.199.108.153                     |
| A       | @        | 185.199.109.153                     |
| A       | @        | 185.199.110.153                     |
| A       | @        | 185.199.111.153                     |

### 步骤 3：在 GitHub 设置

1. 进入仓库 **Settings** → **Pages**
2. 在 **Custom domain** 输入你的域名（如 `www.deeplink.com`）
3. 点击 **Save**
4. 勾选 **Enforce HTTPS**
5. 等待 DNS 生效（最长 24-48 小时）

### 步骤 4：推送 CNAME 文件

```bash
git add CNAME
git commit -m "Add custom domain"
git push
```

---

## 🔍 查看部署状态

1. 进入仓库页面，点击顶部 **Actions** 标签
2. 可以看到每次推送后的部署记录
3. 绿色 ✅ 表示部署成功，红色 ❌ 表示失败（点击查看错误详情）

---

## ❓ 常见问题

**Q: 网站显示 404？**
- 确认 Settings → Pages 的 Source 设置为 `main` 分支、`/ (root)` 目录
- 确认仓库根目录有 `index.html` 文件
- 等待 3-5 分钟后重试

**Q: CSS/JS 没有加载，页面样式错乱？**
- 确认所有文件已经上传（检查 GitHub 仓库页面能看到 css/、js/ 文件夹）
- 清除浏览器缓存后刷新（Ctrl + Shift + R）

**Q: 图片不显示？**
- 确认图片文件已放入对应的 assets/ 子文件夹
- 确认 config/content.js 中的图片路径与实际文件名一致
- 图片文件名不要包含中文或空格

**Q: 推送代码时提示权限错误？**
- 使用 Personal Access Token 替代密码
- Token 获取地址：https://github.com/settings/tokens

**Q: 修改后网页没有更新？**
- 确认已执行 git add / commit / push 三条命令
- 清除浏览器缓存（Ctrl + Shift + R）
- 等待 2-3 分钟让 GitHub 重新构建

---

## 📝 内容更新参考

修改网站文案、图片等内容请参考项目中的 `update-guide.txt` 文件。
