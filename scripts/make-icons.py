"""生成 PWA / 主屏幕图标（深底 + 霓虹品红牌面 + 青色角标）。用法：python scripts/make-icons.py"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

PINK = (255, 46, 136, 255)
CYAN = (34, 225, 255, 255)
BG = (8, 8, 15, 255)
DRINK = 12


def rounded(size, radius, inset):
    return [inset, inset, size - inset, size - inset], radius


def render(size, maskable=False):
    """在 S 倍画布上画，最后缩小抗锯齿。"""
    S = size * 2
    img = Image.new("RGBA", (S, S), BG)

    # 1) 顶部品红氛围光
    glow = Image.new("L", (S, S), 0)
    ImageDraw.Draw(glow).ellipse([-S * 0.15, -S * 0.45, S * 1.15, S * 0.5], fill=110)
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.16))
    glow_layer = Image.new("RGBA", (S, S), PINK)
    img.alpha_composite(Image.composite(glow_layer, Image.new("RGBA", (S, S), (0, 0, 0, 0)), glow))

    pad = S * (0.26 if maskable else 0.18)
    card = [pad, pad * 0.92, S - pad, S - pad * 0.92]
    radius = S * 0.035

    # 2) 牌面外发光
    halo = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.rounded_rectangle(card, radius=radius, outline=PINK, width=int(S * 0.022))
    halo = halo.filter(ImageFilter.GaussianBlur(S * 0.035))
    img.alpha_composite(halo)
    img.alpha_composite(halo)

    d = ImageDraw.Draw(img)

    # 3) 牌面本体
    d.rounded_rectangle(card, radius=radius, fill=(23, 23, 48, 235), outline=PINK, width=max(2, int(S * 0.012)))

    # 4) 中间菱形符号
    cx, cy = S / 2, S / 2
    r = S * 0.155
    d.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], outline=PINK, width=max(2, int(S * 0.016)))
    r2 = S * 0.055
    d.polygon([(cx, cy - r2), (cx + r2, cy), (cx, cy + r2), (cx - r2, cy)], fill=CYAN)

    # 5) 角标：左上品红、右下青色（跟机台边框一致）
    w = max(2, int(S * 0.016))
    a = S * 0.075
    inset = max(2, int(S * 0.012))
    x0, y0, x1, y1 = card[0] + inset, card[1] + inset, card[2] - inset, card[3] - inset
    d.line([(x0, y0 + a), (x0, y0), (x0 + a, y0)], fill=PINK, width=w, joint="curve")
    d.line([(x1 - a, y1), (x1, y1), (x1, y1 - a)], fill=CYAN, width=w, joint="curve")

    return img.resize((size, size), Image.LANCZOS)


for name, px, maskable in [
    ("icon-192.png", 192, False),
    ("icon-512.png", 512, False),
    ("icon-maskable-512.png", 512, True),
    ("apple-touch-icon.png", 180, False),
]:
    render(px, maskable).save(OUT / name)
    print("wrote", OUT / name)
