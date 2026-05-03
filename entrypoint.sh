#!/bin/bash
set -e

echo "✨ 星河画廊 · 启动中..."

mkdir -p /app/db /app/staticfiles
mkdir -p /app/media/avatars /app/media/images /app/media/videos

python manage.py migrate --noinput
python manage.py collectstatic --noinput

if [ -z "$DJANGO_SUPERUSER_USERNAME" ]; then
    DJANGO_SUPERUSER_USERNAME="admin"
fi
if [ -z "$DJANGO_SUPERUSER_PASSWORD" ]; then
    DJANGO_SUPERUSER_PASSWORD="admin123"
fi

python -c "
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()
from django.contrib.auth.models import User
username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'admin')
password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', 'admin123')
if not User.objects.filter(username=username).exists():
    User.objects.create_superuser(username, 'admin@localhost', password)
    print(f'管理员已创建: {username}')
else:
    print('管理员已存在')
"

echo "启动 Gunicorn..."
exec gunicorn config.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers 3 \
    --timeout 120 \
    --access-logfile - \
    --error-logfile -
