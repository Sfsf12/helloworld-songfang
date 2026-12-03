# Hello World 网站（我的第一个 AI 开发的网站）

纯 Node.js 原生 `http` 模块实现，**无需安装任何第三方依赖**，只要本机安装了 Node.js 即可运行。

## 项目文件结构

```
hello-world-site/
├── package.json   # 项目元信息与启动脚本
├── server.js      # 服务器主程序（HTTP 服务、首页渲染、时间接口）
└── README.md     # 项目说明
```

## 运行环境要求

- Node.js 14 及以上版本（推荐 LTS）
- 查看版本：`node -v`

## 运行步骤

1. 进入项目目录：

```bash
cd hello-world-site
```

2. 启动网站（二选一）：

```bash
node server.js
```

或使用 npm 脚本：

```bash
npm start
```

3. 打开浏览器访问：

```
http://localhost:3000
```

页面将显示：

> Hello World！我是【songfang】，我的第一个AI开发的网站

并实时显示当前服务器时间（北京时间，每秒自动刷新）。

4. 停止服务：在终端按 `Ctrl + C`。

## 接口说明

| 路径       | 方法 | 说明                                   |
| ---------- | ---- | -------------------------------------- |
| `/`        | GET  | 返回首页 HTML，含问候语与服务器时间     |
| `/api/time`| GET  | 返回 JSON：`{ "time": "2026-12-03 08:30:00" }` |

## 修改端口

打开 `server.js`，修改文件顶部的：

```js
const PORT = 3000;
```

改成你想要的端口号后重新启动即可。

> （注：部分内容由豆包 AI 生成）