const express = require('express');
require('dotenv').config();

const { testConnection } = require('./config/db');
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use(express.static('public'));

// 路由
app.use('/api', userRoutes);

// 启动服务器
async function startServer() {
  await testConnection();

  app.listen(PORT, () => {
    console.log(`✓ 服务器运行在 http://localhost:${PORT}`);
  });
}

startServer();
