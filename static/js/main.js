/* ═══════════════════════════════════════════
   星河画廊 · 深空星河动画
   ═══════════════════════════════════════════ */

const quotes = [
    '在孤独的雨夜里，每一帧画面都是一首未完的诗',
    '时间会治愈一切，也会带走一切，唯有记忆永恒',
    '每个人都是自己故事里的主角，别人故事里的配角',
    '世界很大，幸福很小，但刚好够我们好好活着',
    '所有失去的，都会以另一种方式归来',
    '人生如逆旅，我亦是行人',
    '今天的烦恼就留给明天的自己吧，反正明天也不一定想解决',
    '人生苦短，再来一碗',
    '别担心，你不是一个人在摸鱼',
    '既然上了生活的贼船，那就做一个快乐的海盗',
    '你比你想象的更强大，只是还没发现而已',
    '每一步都算数，即使是最小的一步',
    '星光不负赶路人，时光不负有心人',
    '保持热爱，奔赴山海',
    '有些人，一旦错过就不再',
    '我们笑着说再见，却深知再见遥遥无期',
    '愿你所有的情深意重，都能换来岁月温柔',
    '生活明朗，万物可爱，人间值得，未来可期',
    '慢慢来，谁还没有一个光明的未来呢',
    '如果结果不如你所愿，就在尘埃落定前奋力一搏',
    '所谓活着的人，就是不断挑战的人',
    '与其担心未来，不如现在好好努力',
    '你今天的努力，是幸运的伏笔',
    '最怕一生碌碌无为，还安慰自己平凡可贵',
    '后来我们什么都有了，却没有了我们',
    '你要相信，这个世界运气是守恒的',
    '世界上最美不过的景致，是那些最初的心动',
    '万物皆有裂痕，那是光照进来的地方',
    '摄影是把瞬间变成永恒的魔法',
    '每一幅画背后，都藏着一个不愿醒来的梦',
    '镜头记录的不是画面，是那一刻的心跳',
    '有些风景，只有用心才能看见',
    '按下快门的那一秒，世界为你静止',
    '画画的人，把说不出口的话都藏在了颜色里',
    '深夜适合看图，也适合和自己独处',
    '好看的皮囊千篇一律，有趣的灵魂都在画里',
    '不是所有流浪的人都迷失了方向',
    '把生活调成静音，才能听见心里的声音',
    '你看到的每一帧，都是我眼中的整个宇宙',
    '世间所有的温柔，都值得被拍下来',
    '回忆是唯一不会褪色的照片',
    '月亮不会奔向你，但我会',
    '日落是免费的，春风是免费的，而你也是',
    '愿你看遍世间美好，仍觉人间值得',
];

// ── 名言轮播 ──
function initQuotes() {
    const el = document.getElementById('quote-text');
    if (!el) return;
    let idx = Math.floor(Math.random() * quotes.length);

    function show() {
        el.classList.remove('show');
        setTimeout(() => {
            el.textContent = quotes[idx];
            el.classList.add('show');
            idx = (idx + 1) % quotes.length;
        }, 800);
    }

    show();
    setInterval(show, 8000);
}

// ── 星空粒子 + 极光波纹 ──
function initParticleBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [], mouse = { x: -1000, y: -1000 };
    const PARTICLE_COUNT = 100;
    const MAX_DIST = 140;
    const COLORS = [
        'rgba(91, 127, 255,',
        'rgba(91, 232, 208,',
        'rgba(255, 107, 157,',
        'rgba(139, 163, 255,',
        'rgba(240, 192, 96,',
    ];

    let auroraTime = 0;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 2.5 + 0.8,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.02 + 0.008,
            brightness: Math.random() * 0.3 + 0.5,
        };
    }

    function init() {
        resize();
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(createParticle());
        }
    }

    function drawAuroraWaves() {
        auroraTime += 0.003;
        const waveCount = 3;
        const colors = [
            [91, 127, 255],
            [91, 232, 208],
            [255, 107, 157],
        ];

        for (let c = 0; c < waveCount; c++) {
            const [r, g, b] = colors[c];
            const yBase = h * (0.3 + c * 0.2);
            const amplitude = 60 + c * 20;
            const freq = 0.002 + c * 0.001;
            const phase = auroraTime * (0.8 + c * 0.3);

            ctx.beginPath();
            ctx.moveTo(0, h);
            for (let x = 0; x <= w; x += 4) {
                const y = yBase
                    + Math.sin(x * freq + phase) * amplitude
                    + Math.sin(x * freq * 2.5 + phase * 1.3) * (amplitude * 0.3);
                ctx.lineTo(x, y);
            }
            ctx.lineTo(w, h);
            ctx.closePath();

            const grad = ctx.createLinearGradient(0, yBase - amplitude, 0, h);
            grad.addColorStop(0, `rgba(${r},${g},${b},0.03)`);
            grad.addColorStop(0.5, `rgba(${r},${g},${b},0.015)`);
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.fill();
        }
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);

        drawAuroraWaves();

        // 连线
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    const alpha = (1 - dist / MAX_DIST) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = particles[i].color + alpha + ')';
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }

            // 鼠标交互
            const mdx = particles[i].x - mouse.x;
            const mdy = particles[i].y - mouse.y;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mDist < 180) {
                const alpha = (1 - mDist / 180) * 0.25;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.strokeStyle = particles[i].color + alpha + ')';
                ctx.lineWidth = 0.7;
                ctx.stroke();

                // 鼠标光晕
                const glowAlpha = (1 - mDist / 180) * 0.08;
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y, 30, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(139, 163, 255, ${glowAlpha})`;
                ctx.fill();
            }
        }

        // 粒子
        particles.forEach(p => {
            p.pulse += p.pulseSpeed;
            const glow = Math.sin(p.pulse) * 0.3 + 0.7;
            const r = p.r * glow;

            // 外发光
            ctx.beginPath();
            ctx.arc(p.x, p.y, r * 4.5, 0, Math.PI * 2);
            ctx.fillStyle = p.color + (glow * 0.05) + ')';
            ctx.fill();

            // 核心
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fillStyle = p.color + (glow * p.brightness + 0.25) + ')';
            ctx.fill();

            // 移动
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
            p.x = Math.max(0, Math.min(w, p.x));
            p.y = Math.max(0, Math.min(h, p.y));
        });

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);

    // 仅在有鼠标的设备上启用鼠标交互
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (hasFinePointer) {
        document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
        document.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });
    }
    init();
    draw();
}

// ── 流星 ──
function initShootingStars() {
    function createStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        const startX = Math.random() * 70;
        const startY = Math.random() * 40;
        star.style.left = startX + '%';
        star.style.top = startY + '%';
        star.style.width = (70 + Math.random() * 100) + 'px';

        document.body.appendChild(star);

        const angle = 25 + Math.random() * 30;
        const speed = 450 + Math.random() * 400;
        const duration = 700 + Math.random() * 600;
        const rad = angle * Math.PI / 180;
        const dx = Math.cos(rad) * speed;
        const dy = Math.sin(rad) * speed;
        const startTime = performance.now();

        function animate(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 2);

            star.style.transform = `translate(${dx * ease}px, ${dy * ease}px) rotate(${angle}deg)`;

            if (progress < 0.12) {
                star.style.opacity = progress / 0.12;
            } else if (progress > 0.55) {
                star.style.opacity = 1 - (progress - 0.55) / 0.45;
            } else {
                star.style.opacity = 1;
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                star.remove();
            }
        }

        requestAnimationFrame(animate);
    }

    function scheduleNext() {
        const delay = 1800 + Math.random() * 3500;
        setTimeout(() => {
            createStar();
            if (Math.random() < 0.3) setTimeout(createStar, 200 + Math.random() * 400);
            scheduleNext();
        }, delay);
    }

    scheduleNext();
}

// ── 闪烁星星 ──
function initTwinkleStars() {
    const count = 55;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'twinkle-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        const size = Math.random() * 2.5 + 0.8;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.setProperty('--duration', (3 + Math.random() * 6) + 's');
        star.style.setProperty('--max-opacity', (0.3 + Math.random() * 0.6).toFixed(2));
        star.style.animationDelay = -(Math.random() * 10) + 's';
        document.body.appendChild(star);
    }
}

// ── 漂浮光点（萤火虫效果）──
function initFloatingOrbs() {
    const count = 8;
    const colors = ['#5b7fff', '#5be8d0', '#ff6b9d', '#f0c060'];

    for (let i = 0; i < count; i++) {
        const orb = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = 4 + Math.random() * 6;

        Object.assign(orb.style, {
            position: 'fixed',
            width: size + 'px',
            height: size + 'px',
            background: color,
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: '0',
            filter: `blur(${1 + Math.random() * 2}px)`,
            boxShadow: `0 0 ${size * 3}px ${color}40, 0 0 ${size * 6}px ${color}20`,
            opacity: '0',
            transition: 'opacity 2s ease',
        });

        document.body.appendChild(orb);

        let x = Math.random() * window.innerWidth;
        let y = Math.random() * window.innerHeight;
        let vx = (Math.random() - 0.5) * 0.5;
        let vy = (Math.random() - 0.5) * 0.5;
        let phase = Math.random() * Math.PI * 2;
        const breatheSpeed = 0.008 + Math.random() * 0.01;

        setTimeout(() => { orb.style.opacity = '0.6'; }, 500 + i * 300);

        function animate() {
            phase += breatheSpeed;
            x += vx + Math.sin(phase * 0.7) * 0.3;
            y += vy + Math.cos(phase * 0.5) * 0.3;

            if (x < -20) x = window.innerWidth + 20;
            if (x > window.innerWidth + 20) x = -20;
            if (y < -20) y = window.innerHeight + 20;
            if (y > window.innerHeight + 20) y = -20;

            const breathe = 0.3 + Math.sin(phase) * 0.35;
            orb.style.transform = `translate(${x}px, ${y}px)`;
            orb.style.opacity = breathe.toFixed(2);

            requestAnimationFrame(animate);
        }

        animate();
    }
}

// ── Tab 切换 ──
function initTabs() {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const el = document.getElementById(target);
            if (el) el.classList.add('active');
        });
    });
}

// ── 点赞/收藏 AJAX ──
function initActions() {
    document.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            fetch(this.dataset.url, {
                method: 'POST',
                headers: {
                    'X-CSRFToken': getCookie('csrftoken'),
                    'X-Requested-With': 'XMLHttpRequest',
                },
            })
            .then(r => r.json())
            .then(data => {
                const countEl = this.querySelector('.count');
                if (this.dataset.action === 'like') {
                    this.classList.toggle('liked', data.liked);
                    if (countEl) countEl.textContent = data.count;
                } else if (this.dataset.action === 'favorite') {
                    this.classList.toggle('favorited', data.favorited);
                    if (countEl) countEl.textContent = data.count;
                }
            });
        });
    });
}

function getCookie(name) {
    const v = `; ${document.cookie}`;
    const p = v.split(`; ${name}=`);
    if (p.length === 2) return p.pop().split(';').shift();
}

// ── 消息自动消失 ──
function initMessages() {
    document.querySelectorAll('.msg').forEach(msg => {
        setTimeout(() => {
            msg.style.transition = 'opacity 0.5s, transform 0.5s';
            msg.style.opacity = '0';
            msg.style.transform = 'translateY(-10px)';
            setTimeout(() => msg.remove(), 500);
        }, 3500);
    });
}

// ── 上传进度条 ──
function initUpload() {
    document.querySelectorAll('.upload-form').forEach(form => {
        const bar = form.querySelector('.progress-bar');
        const fill = form.querySelector('.progress-fill');
        const text = form.querySelector('.progress-text');
        const btn = form.querySelector('button[type=submit]');
        if (!bar) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            bar.style.display = 'block';
            btn.disabled = true;
            btn.textContent = '上传中...';

            const xhr = new XMLHttpRequest();
            xhr.upload.addEventListener('progress', function (ev) {
                if (ev.lengthComputable) {
                    const pct = Math.round((ev.loaded / ev.total) * 100);
                    fill.style.width = pct + '%';
                    text.textContent = pct + '%';
                }
            });

            xhr.addEventListener('load', function () {
                fill.style.width = '100%';
                text.textContent = '完成';
                setTimeout(() => {
                    window.location.href = xhr.responseURL || window.location.href;
                }, 300);
            });

            xhr.addEventListener('error', function () {
                fill.style.background = 'var(--accent)';
                text.textContent = '失败';
                btn.disabled = false;
                btn.textContent = '重试';
            });

            xhr.open('POST', form.action);
            xhr.send(new FormData(form));
        });
    });
}

// ── 文件选择预览 ──
function initFilePreview() {
    document.querySelectorAll('.upload-drop').forEach(drop => {
        const input = drop.parentElement.querySelector('input[type=file]');
        if (!input) return;
        input.addEventListener('change', function () {
            if (this.files.length > 0) {
                const mb = (this.files[0].size / 1024 / 1024).toFixed(1);
                drop.querySelector('p').textContent = this.files[0].name + ' (' + mb + 'MB)';
                drop.style.borderColor = 'var(--primary)';
            }
        });
    });
}

// ── 卡片入场动画 ──
function initCardReveal() {
    const cards = document.querySelectorAll('.image-card, .follow-item, .inbox-item');
    if (!cards.length) return;

    let revealIndex = 0;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, revealIndex * 60);
                revealIndex++;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
        observer.observe(card);
    });
}

// ── 初始化 ──
document.addEventListener('DOMContentLoaded', () => {
    initParticleBackground();
    initShootingStars();
    initTwinkleStars();
    initFloatingOrbs();
    initQuotes();
    initTabs();
    initActions();
    initMessages();
    initUpload();
    initFilePreview();
    initCardReveal();
});
