// server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// 从环境变量读取 API Key（Vercel 中设置）
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

// 代理接口
app.post('/api/deepseek', async (req, res) => {
    try {
        const { messages, temperature = 0.7, max_tokens = 800 } = req.body;
        const response = await axios.post(
            'https://api.deepseek.com/v1/chat/completions',
            {
                model: 'deepseek-chat',
                messages,
                temperature,
                max_tokens,
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
                }
            }
        );
        res.json({ success: true, data: response.data });
    } catch (error) {
        console.error('代理错误:', error.response?.data || error.message);
        res.status(500).json({ success: false, error: error.response?.data || error.message });
    }
});

// 托管静态文件（前端页面）
app.use(express.static('.'));

// 导出为 Vercel 的 Serverless 函数
module.exports = app;