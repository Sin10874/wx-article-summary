# WeWe RSS 部署指南

## 服务器要求
- 最低：1 核 CPU / 1GB 内存 / 20GB 硬盘
- 推荐：2 核 CPU / 2GB 内存 / 40GB 硬盘
- 已安装 Docker + Docker Compose

## 部署步骤

### 1. 上传文件到服务器
```bash
# 在服务器上创建目录
mkdir -p ~/wewe-rss && cd ~/wewe-rss

# 将 docker-compose.yml 上传到此目录
```

### 2. 修改配置
编辑 `docker-compose.yml`，修改以下配置：
- `SERVER_ORIGIN_URL`: 改为你的域名，如 `https://rss.example.com`
- `AUTH_CODE`: 设置一个访问密码

### 3. 启动服务
```bash
docker-compose up -d
```

### 4. 配置 Nginx 反向代理
```bash
# 复制 nginx.conf 内容到 Nginx 配置
sudo nano /etc/nginx/sites-available/wewe-rss

# 创建软链接
sudo ln -s /etc/nginx/sites-available/wewe-rss /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重载 Nginx
sudo systemctl reload nginx
```

### 5. 配置 SSL（使用 Let's Encrypt）
```bash
sudo certbot --nginx -d rss.your-domain.com
```

### 6. 首次登录
1. 访问 `https://rss.your-domain.com`
2. 输入 AUTH_CODE 访问管理界面
3. 使用微信扫码登录（微信读书账号）

### 7. 添加公众号订阅
1. 点击"添加订阅"
2. 粘贴目标公众号的任意文章链接
3. 系统自动生成 RSS 地址，格式如：
   ```
   https://rss.your-domain.com/feeds/xxxxx.atom
   ```

### 8. 将 RSS 地址添加到 Supabase
在 Supabase Dashboard → subscriptions 表中添加记录：
```sql
INSERT INTO subscriptions (name, rss_url, is_active) VALUES
('公众号名称', 'https://rss.your-domain.com/feeds/xxxxx.atom', true);
```

## 注意事项
- 添加订阅不要太频繁，每次间隔 1 分钟以上
- 如果被临时封禁，等待 24 小时自动恢复
- 定期检查微信读书登录状态

## 常用命令
```bash
# 查看日志
docker-compose logs -f

# 重启服务
docker-compose restart

# 停止服务
docker-compose down

# 更新镜像
docker-compose pull && docker-compose up -d
```
