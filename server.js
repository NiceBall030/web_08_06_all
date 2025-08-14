// 文件名: server.js (已升级，支持分页和搜索)

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const mongoURI = 'mongodb://localhost:27017/DATA';

// const mongoURI = 'mongodb://100.68.138.224:27017/DATA'; // <-- 使用你的云服务器IP
// const mongoURI = 'mongodb://192.168.1.49:27017/DATA';

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('成功连接到 MongoDB 数据库!'))
    .catch(err => console.error('数据库连接失败:', err));

const dataSchema = new mongoose.Schema({
    品名: String,
    编码: String,
    零件: String, // 数据库中的“零件”字段
    型号: String, // 数据库中的“型号”字段
    图片: String, // 数据库中的“图片”字段
    价格: Number,
    数量: Number,
}, { collection: 'data3' });

const Data = mongoose.model('Data', dataSchema);

// --- 升级后的 API 接口 ---
app.get('/api/data3', async (req, res) => {
    try {
        // 1. 从前端的请求中获取分页和搜索参数
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12; // 默认每页12个
        const searchQuery = req.query.q || ''; // 获取搜索关键词

        // 2. 构建数据库查询条件
        let query = {};
        if (searchQuery) {
            // 如果有搜索词，则在“品名”和“编码”字段中进行模糊查询
            // 'i' 表示不区分大小写
            query = {
                $or: [
                    { 品名: { $regex: searchQuery, $options: 'i' } },
                    { 编码: { $regex: searchQuery, $options: 'i' } },
                    { 型号: { $regex: searchQuery, $options: 'i' } }, // 让搜索更强大
                    { 零件: { $regex: searchQuery, $options: 'i' } }, 
                    { 数量: { $regex: searchQuery, $options: 'i' } }

                ]
            };
        }

        // 3. 计算需要跳过的文档数量
        const skip = (page - 1) * limit;

        // 4. 执行两次查询：一次获取总数，一次获取当页数据
        const totalDocs = await Data.countDocuments(query); // 符合条件的总数
        const data = await Data.find(query).skip(skip).limit(limit); // 获取当页数据

        // 5. 计算总页数
        const totalPages = Math.ceil(totalDocs / limit);

        // 6. 将数据和分页信息一起返回给前端
        res.json({
            data,
            totalPages,
            currentPage: page
        });

    } catch (error) {
        console.error('获取数据时出错:', error);
        res.status(500).json({ message: '服务器内部错误' });
    }
});

app.listen(port, () => {
    console.log(`后端服务已启动，正在监听 http://localhost:${port}`);
});