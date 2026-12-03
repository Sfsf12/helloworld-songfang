// ============================================================
//  hello-world-site / server.js
//  纯 Node.js 原生 http 模块实现，无需 npm install 任何依赖
//  运行命令：node server.js
//  访问地址：http://localhost:3000
// ============================================================

const http = require('http');

// 监听端口，可根据需要修改
const PORT = 3000;

// 获取当前服务器时间（东八区 / 北京时间，格式：YYYY-MM-DD HH:mm:ss）
function getServerTime() {
  const now = new Date();
  // 使用 Intl 格式化，时区固定为 Asia/Shanghai（UTC+8）
  const formatter = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const parts = formatter.formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type).value;
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')}`;
}

// 首页 HTML：服务端先渲染一次当前时间，前端 JS 每秒请求 /api/time 实时刷新
function renderHtml(initialTime) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hello World - 我的第一个AI开发的网站</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
      color: #fff;
    }
    .card {
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 20px;
      padding: 60px 80px;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    }
    h1 {
      font-size: 36px;
      line-height: 1.6;
      margin-bottom: 30px;
      max-width: 900px;
      word-break: break-word;
    }
    .time-box {
      font-size: 22px;
      background: rgba(0, 0, 0, 0.25);
      border-radius: 12px;
      padding: 16px 28px;
      display: inline-block;
      letter-spacing: 1px;
    }
    .time-label { font-size: 15px; opacity: 0.8; margin-bottom: 8px; }
    #server-time { font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World！我是【songfang】，我的第一个AI开发的网站</h1>
    <div class="time-box">
      <div class="time-label">当前服务器时间（北京时间）</div>
      <div id="server-time">${initialTime}</div>
    </div>
  </div>

  <script>
    // 每秒向服务器请求一次最新时间，保证页面显示的始终是服务器时间
    async function refreshTime() {
      try {
        const res = await fetch('/api/time');
        const data = await res.json();
        document.getElementById('server-time').textContent = data.time;
      } catch (err) {
        console.error('获取服务器时间失败：', err);
      }
    }
    // 页面加载后立即刷新一次，之后每 1000 毫秒（1 秒）刷新一次
    refreshTime();
    setInterval(refreshTime, 1000);
  </script>
</body>
</html>`;
}

// 创建 HTTP 服务
const server = http.createServer((req, res) => {
  // 首页：返回完整 HTML 页面
  if (req.method === 'GET' && req.url === '/') {
    const html = renderHtml(getServerTime());
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }

  // 接口：返回当前服务器时间（JSON），供前端每秒轮询刷新
  if (req.method === 'GET' && req.url === '/api/time') {
    const payload = JSON.stringify({ time: getServerTime() });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(payload);
    return;
  }

  // 其他路径：404
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

// 启动服务
server.listen(PORT, () => {
  console.log('========================================');
  console.log('  我的第一个AI开发的网站已启动！');
  console.log('  请在浏览器打开：http://localhost:' + PORT);
  console.log('  按 Ctrl + C 停止服务');
  console.log('========================================');
});
//（注：内容由AI生成）
