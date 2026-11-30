"""
生成 App 图标：渐变圆角底 + 打开的书剪影 + 上升折线
用法: python3 scripts/make-icons.py
"""
import math
import os

from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'images')
os.makedirs(OUT, exist_ok=True)

C_TOP = (79, 70, 229)      # #4F46E5
C_BOT = (124, 58, 237)     # #7C3AED
WHITE = (255, 255, 255)
ACCENT = (251, 191, 36)    # #FBBF24


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient(size, top=C_TOP, bot=C_BOT):
    """对角线性渐变"""
    img = Image.new('RGB', (size, size))
    px = img.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * (size - 1))
            px[x, y] = lerp(top, bot, t)
    return img


def quad(p0, p1, p2, n=48):
    """二次贝塞尔采样"""
    pts = []
    for i in range(n + 1):
        t = i / n
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
        pts.append((x, y))
    return pts


def book_path(s):
    """打开的书剪影轮廓（相对 0-1 坐标再放大）"""
    def P(x, y):
        return (x * s, y * s)

    top_left = quad(P(0.19, 0.60), P(0.32, 0.455), P(0.50, 0.505), 40)
    top_right = quad(P(0.50, 0.505), P(0.68, 0.455), P(0.81, 0.60), 40)
    bot_right = quad(P(0.81, 0.72), P(0.68, 0.645), P(0.50, 0.685), 40)
    bot_left = quad(P(0.50, 0.685), P(0.32, 0.645), P(0.19, 0.72), 40)
    return top_left + top_right + bot_right + bot_left


def rounded_mask(size, radius_ratio=0.2237):
    mask = Image.new('L', (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * radius_ratio), fill=255)
    return mask


def draw_icon(size, with_bg=True, bg_color=None, monochrome=False, pad_ratio=0.0):
    """monochrome: 只画白色剪影（Android 单色图标）"""
    scale = size
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    if with_bg:
        if bg_color:
            base = Image.new('RGBA', (size, size), bg_color + (255,))
        else:
            base = gradient(size).convert('RGBA')
        base.putalpha(rounded_mask(size))
        canvas.alpha_composite(base)

    inner = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(inner)

    ink = WHITE if not monochrome else (255, 255, 255)
    accent = ACCENT if not monochrome else (255, 255, 255)

    # 书本剪影
    d.polygon(book_path(scale), fill=ink)

    # 书脊（中缝）：用背景色挖一条细缝
    if not monochrome:
        seam = ImageDraw.Draw(inner)
        seam.line(
            [(0.50 * scale, 0.505 * scale), (0.50 * scale, 0.685 * scale)],
            fill=(92, 72, 210, 255),
            width=max(3, int(scale * 0.018)),
        )

    # 上升折线 + 节点
    pts = [
        (0.255 * scale, 0.375 * scale),
        (0.405 * scale, 0.285 * scale),
        (0.545 * scale, 0.335 * scale),
        (0.755 * scale, 0.175 * scale),
    ]
    d.line(pts, fill=accent, width=max(4, int(scale * 0.038)), joint='curve')
    for x, y in pts[:-1]:
        r = scale * 0.026
        d.ellipse([x - r, y - r, x + r, y + r], fill=accent)

    # 末端箭头
    ax, ay = pts[-1]
    d.polygon(
        [
            (ax + scale * 0.028, ay - scale * 0.004),
            (ax - scale * 0.052, ay - scale * 0.038),
            (ax - scale * 0.030, ay + scale * 0.046),
        ],
        fill=accent,
    )

    if pad_ratio:
        padded = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        p = int(size * pad_ratio)
        padded.paste(inner, (p, p), inner)
        inner = padded

    canvas.alpha_composite(inner)
    return canvas


# ---- 主图标 ----
icon = draw_icon(1024)
icon.save(os.path.join(OUT, 'icon.png'))

# ---- favicon ----
draw_icon(48).save(os.path.join(OUT, 'favicon.png'))

# ---- 启动图图标（透明底，留白） ----
splash = draw_icon(512, with_bg=False, pad_ratio=0.06)
splash.save(os.path.join(OUT, 'splash-icon.png'))

# ---- Android 图标 ----
draw_icon(432, with_bg=False, pad_ratio=0.14).save(
    os.path.join(OUT, 'android-icon-foreground.png')
)
Image.new('RGBA', (432, 432), (79, 70, 229, 255)).save(
    os.path.join(OUT, 'android-icon-background.png')
)
draw_icon(432, with_bg=False, monochrome=True, pad_ratio=0.14).save(
    os.path.join(OUT, 'android-icon-monochrome.png')
)

print('图标已生成：')
for f in sorted(os.listdir(OUT)):
    p = os.path.join(OUT, f)
    if f.endswith('.png'):
        print(f'  {f}  {os.path.getsize(p)//1024}KB')
