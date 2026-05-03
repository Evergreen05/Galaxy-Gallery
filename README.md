# ✨ 星河画廊 · Galaxy Gallery

> 在光影之间，捕捉那些无法言说的瞬间

一个深空星河风格的图画与影像在线浏览平台。

## 技术栈

- **后端**: Django + SQLite + Gunicorn
- **前端**: Django 模板引擎 + 原生 CSS 动画 + 原生 JavaScript
- **视频处理**: MoviePy + FFmpeg（自动生成封面）
- **部署**: Docker + Nginx

## 功能一览

### 用户系统
- ✅ 邮箱注册 / 邮箱登录
- ✅ 修改用户名、头像、个性签名
- ✅ 用户互相关注 / 粉丝列表
- ✅ 私信系统（收件箱、对话气泡）
- ✅ 未读私信角标提醒

### 图画馆 & 影像馆
- ✅ 图画上传（JPG / PNG / GIF / WebP，限 20MB）
- ✅ 视频上传（MP4 / WebM / OGG / MOV / AVI / MKV，限 200MB）
- ✅ 上传进度条
- ✅ 未传封面时自动截取视频首帧
- ✅ HTML5 在线播放器
- ✅ 图画馆/影像馆按点赞量排序
- ✅ 首页展示最新 3 个

### 互动功能
- ✅ 评论、点赞、收藏（AJAX 无刷新）
- ✅ 个人中心查看收藏列表
- ✅ 关注/取消关注（AJAX 无刷新）

### 前端特效
- ✅ 深空星河主题（极光云雾 + 星空粒子连线）
- ✅ 流星划过动画（随机方向，带光晕尾迹）
- ✅ 闪烁星辰（55 颗，随机明灭）
- ✅ 漂浮光点（萤火虫效果，8 个彩色光点）
- ✅ 极光波纹（Canvas 绘制 3 道流动光带）
- ✅ 鼠标交互（PC 端粒子连线 + 光晕跟随）
- ✅ 名言轮播（45 条，每 8 秒切换）
- ✅ 动态渐变标题
- ✅ 卡片悬浮光效 + 入场渐现动画
- ✅ 玻璃质感 UI（毛玻璃模糊 + 渐变装饰线）
- ✅ 响应式布局（移动端适配）

### 管理后台
- ✅ 用户管理（批量禁用/启用、禁止/允许上传评论）
- ✅ 内容管理（图画/视频/评论，支持批量删除）
- ✅ 私信管理（批量标记已读/未读）
- ✅ 粉丝数可排序

## 默认管理员

- 邮箱: `admin@localhost`
- 密码: `admin123`
- ⚠️ 请登录后立即修改密码！

## Docker 部署

```bash
scp -r melancholy_gallery/ root@your-server:/opt/
ssh root@your-server
cd /opt/melancholy_gallery
cp .env.example .env
docker compose up -d --build
```

## 更新部署

```bash
# 上传修改的文件到服务器
scp static/css/style.css root@your-server:/opt/melancholy_gallery/static/css/
scp static/js/main.js root@your-server:/opt/melancholy_gallery/static/js/
scp templates/base.html root@your-server:/opt/melancholy_gallery/templates/
scp gallery/views.py root@your-server:/opt/melancholy_gallery/gallery/

# 重新构建部署
ssh root@your-server "cd /opt/melancholy_gallery && docker compose up -d --build"
```

## 目录结构

```
melancholy_gallery/
├── config/              # Django 配置
├── gallery/             # 主应用
│   ├── models.py        # 数据模型
│   ├── views.py         # 视图
│   ├── forms.py         # 表单
│   ├── admin.py         # 管理后台
│   ├── backends.py      # 邮箱登录
│   └── context_processors.py
├── templates/           # 模板
│   ├── base.html        # 基础模板（导航、背景、页脚）
│   ├── gallery/         # 业务页面模板
│   └── registration/    # 登录注册模板
├── static/
│   ├── css/style.css    # 深空星河主题样式
│   └── js/main.js       # 动态背景 & 交互逻辑
├── media/               # 用户上传文件
│   ├── avatars/         # 用户头像
│   ├── images/          # 图画
│   └── videos/          # 视频及封面
├── nginx/nginx.conf     # Nginx 反向代理配置
├── Dockerfile
├── docker-compose.yml
├── entrypoint.sh        # 容器启动脚本（迁移、建管理员）
├── requirements.txt
└── .env.example         # 环境变量模板
```

## 许可

仅供学习使用。
