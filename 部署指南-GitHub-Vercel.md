# 🚀 四月旅行社 — GitHub + Vercel 部署操作指南

> 按以下步骤操作，每一步均有截图级详细说明，预计耗时 10 分钟。

---

## 目录
1. [准备工作：确认文件结构](#1-准备工作)
2. [上传代码到 GitHub](#2-上传代码到-github)
3. [关联 Vercel 实现自动部署](#3-关联-vercel)
4. [获取公开访问链接](#4-获取公开链接)
5. [后续更新流程](#5-后续更新)
6. [常见问题排查](#6-常见问题)

---

## 1. 准备工作

### ✅ 部署文件确认清单

确保 `website` 文件夹包含以下全部文件（当前已就绪）：

```
website/
├── index.html          ← 网站主页
├── styles.css          ← 样式表
├── script.js           ← 交互逻辑（轮播、导航、语言切换）
├── editor.js           ← 组员编辑系统
├── i18n.js             ← 中西双语翻译数据
├── .gitignore          ← Git 忽略规则
├── hero-1.jpg          ← 首页轮播图 1
├── hero-2.jpg          ← 首页轮播图 2
├── hero-3.jpg          ← 首页轮播图 3
├── quito.jpg           ← 基多老城
├── mitad-del-mundo.jpg ← 赤道纪念碑
├── amazonas.jpg        ← 亚马逊雨林
└── galapagos.jpg       ← 加拉帕戈斯群岛
```

> ⚠️ 所有文件名已改为英文 ASCII 命名，图片路径均为相对路径，可直接部署。

### 🔧 需要准备的工具

| 工具 | 下载地址 | 用途 |
|------|---------|------|
| Git | https://git-scm.com/download/win | 版本控制，推送代码 |
| GitHub 账号 | https://github.com | 代码托管 |
| Vercel 账号 | https://vercel.com | 自动部署 + 生成公开链接 |

> 💡 **Vercel 注册建议**：打开 vercel.com → 点击 "Sign Up" → 选择 **"Continue with GitHub"**（用 GitHub 账号直接登录，省去后续关联步骤）。

---

## 2. 上传代码到 GitHub

### 2.1 在 GitHub 创建仓库

1. 浏览器打开 https://github.com → 登录你的账号
2. 点击右上角 **"+"** → **"New repository"**
3. 填写仓库信息：
   - **Repository name**: `agencia-abril` （或你喜欢的名字）
   - **Description**: `四月旅行社 — Agencia de Viajes Abril | Proyecto Final de Turismo`
   - **Public** ✅ （选 Public，Vercel 免费部署）
   - ⬜ 不要勾选 "Add a README file"（我们已有代码）
   - ⬜ 不要勾选 ".gitignore"
   - ⬜ 不要勾选 "License"
4. 点击 **"Create repository"**

> 创建后会出现一个页面显示命令行指引，**先别关掉**，下一步要用。

### 2.2 在本地初始化 Git 并上传

打开 **终端（PowerShell 或 CMD）**，逐条执行以下命令：

```bash
# 第一步：进入 website 文件夹
cd "C:\Users\gulan\Desktop\西班牙语外教课期末作业\website"

# 第二步：初始化 Git 仓库
git init

# 第三步：添加所有文件到暂存区
git add .

# 第四步：创建第一次提交
git commit -m "🎉 四月旅行社网站首次提交 — 中西双语旅游网站"

# 第五步：关联远程 GitHub 仓库（把下面这行换成你的仓库地址）
git remote add origin https://github.com/你的GitHub用户名/agencia-abril.git

# 第六步：推送代码到 GitHub
git branch -M main
git push -u origin main
```

> 📋 **第五步的仓库地址**：回到 GitHub 创建仓库后的页面，复制 `https://github.com/...` 开头的地址替换。

### 2.3 验证上传成功

刷新 GitHub 仓库页面，你应该看到所有文件（`index.html`、`styles.css`、图片等）已出现在仓库中。

---

## 3. 关联 Vercel

### 3.1 导入 GitHub 项目

1. 打开 https://vercel.com → 登录（建议用 GitHub 账号）
2. 在 Dashboard 页面，点击 **"Add New..."** → **"Project"**
3. 你会看到你的 GitHub 仓库列表
4. 找到 **`agencia-abril`**（或你起的仓库名）→ 点击 **"Import"**

### 3.2 配置部署参数

在项目配置页面：

| 配置项 | 填写内容 | 说明 |
|--------|---------|------|
| **Framework Preset** | `Other` | 我们是纯静态网站 |
| **Root Directory** | 留空或 `./` | 文件在仓库根目录 |
| **Build Command** | 留空 | 无需构建 |
| **Output Directory** | 留空 | 无需输出目录 |

> 🔑 **关键**：保持所有输入框为空即可！Vercel 会自动检测到这是静态 HTML 网站。

### 3.3 一键部署

点击 **"Deploy"** 按钮，等待约 30 秒，Vercel 会自动完成部署。

---

## 4. 获取公开链接

### 🎉 部署成功！

部署完成后，Vercel 会显示庆祝页面，上面有你的**公开访问链接**：

```
https://agencia-abril-xxxxx.vercel.app
```

### 🔗 链接分享

- **默认域名**：Vercel 自动生成 `项目名-随机字符.vercel.app`
- **自定义域名**（可选）：在项目 Dashboard → Settings → Domains 添加你自己的域名
- **二维码分享**：复制链接到任何二维码生成器（如 https://qr-code.io），生成二维码插入到PPT中

### 📱 测试清单

在分享前，建议逐项测试：

- [ ] 页面正常加载，Hero 轮播图每 4 秒自动切换
- [ ] 右上角中/ES 语言切换按钮工作正常
- [ ] 所有 7 张图片正常显示（基多、赤道、亚马逊、加拉帕戈斯、3张轮播）
- [ ] 右下角 ⚙️ 组员编辑系统可正常登录
- [ ] 手机浏览器打开，响应式布局正常
- [ ] 分享链接给同学/老师可正常访问

---

## 5. 后续更新

当你修改了网站内容（如组员编辑了文字、更换了图片），只需在本地 website 目录执行：

```bash
# 添加所有变更
git add .

# 提交变更（修改描述内容）
git commit -m "✏️ 更新模块内容"

# 推送到 GitHub
git push
```

**推送后 Vercel 会自动检测代码变更并重新部署**，无需手动操作。整个过程约 30-60 秒，你的公开链接会自动更新。

> 🔄 这就是 **CI/CD 自动部署**：Git Push → Vercel 自动检测 → 自动构建 → 自动上线。

---

## 6. 常见问题

### Q: 图片不显示？
A: 确认图片文件名与 HTML 中引用**完全一致**（区分大小写！）。在 Vercel 的 Linux 服务器上，`Quito.jpg` 和 `quito.jpg` 是不同的文件。

### Q: 中文显示乱码？
A: 检查 `index.html` 第一行是否有 `<meta charset="UTF-8">`（已包含，无需修改）。

### Q: Vercel 部署失败？
A: 去 Vercel Dashboard → 点击项目 → 查看 "Deployments" 标签 → 点击失败的部署 → 查看 Build Log 错误信息。纯静态网站一般不会失败。

### Q: 组员编辑的内容会丢失吗？
A: 组员编辑的内容保存在**各自浏览器的 localStorage** 中，清除浏览器数据会丢失。如需持久化，可在未来升级为后端存储。

### Q: 如何更换域名？
A: Vercel Dashboard → 你的项目 → Settings → Domains → 添加自定义域名 → 按指引配置 DNS 记录。

### Q: 想让网站更快？
A: 图片文件总计约 4MB，可考虑使用 [TinyPNG](https://tinypng.com) 压缩图片（预计可压缩 40-60%），压缩后替换同名文件再 git push 即可。

---

## 📋 操作速查表

```bash
# === 本地更新后重新部署 ===
cd "C:\Users\gulan\Desktop\西班牙语外教课期末作业\website"
git add .
git commit -m "描述你改了什么"
git push

# === 查看远程仓库地址 ===
git remote -v

# === 如果推送到错误的仓库，重新设置 ===
git remote set-url origin https://github.com/你的用户名/仓库名.git
```

---

> 🎓 **恭喜！** 完成以上步骤后，你就拥有了一个面向全球可访问的双语旅游网站。
> 可以把公开链接（`https://xxx.vercel.app`）发给老师、同学，或生成二维码插入到 PPT 中用于课堂展示。
