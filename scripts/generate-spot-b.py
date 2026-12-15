"""Generate Picture B variants for Spot the Difference.

Pixel-level recolour only: for each difference, the dominant vivid hue near
the hotspot (gradient-weighted, named colours in the label honoured, blue
backgrounds excluded) is hue-shifted only on pixels of that colour family,
so sky/water/background stay unchanged and no circular/blob overlay is drawn.
Differences whose object has no vivid colour family get a small extra
star/heart object drawn at the hotspot instead, so every difference is
visible. Outputs src/assets/images/3d_scenes/spot_b/<scene>_b.jpg plus
base64 mirrors under assets-b64/ for the push pipeline.
"""
import base64, math, os, re
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
COLORS = {'red':5,'orange':30,'yellow':55,'green':130,'teal':175,'blue':215,
          'purple':275,'pink':330,'brown':25,'golden':45,'gold':45}

def load_data():
    content = open(os.path.join(ROOT,'src/data/puzzleContent.ts')).read()
    cat = open(os.path.join(ROOT,'src/data/puzzlesCatalog.ts')).read()
    spot = cat.split("'Spot the Difference': {")[1].split("\n  Mazes:")[0]
    scenes = re.findall(r"sceneImg\('([^']+)'\)", spot)
    alld = re.findall(r"\{ id: '[^']+', x: ([\d.]+), y: ([\d.]+), rx: ([\d.]+), ry: ([\d.]+), filter: 'hue-rotate\((\d+)deg\)[^']*', label: '([^']+)' \}", content)
    packs, i = [], 0
    for c in [3]*10 + [5]*15 + [7]*20:
        packs.append(alld[i:i+c]); i += c
    assert len(scenes) == 45 and i == len(alld), (len(scenes), i, len(alld))
    return scenes, packs

def components(cand, rn, cx, cy, ex, ey, minfrac=0.004):
    cand = ndimage.binary_opening(cand, structure=np.ones((3,3)))
    lab, n = ndimage.label(cand, structure=np.ones((3,3)))
    keep = np.zeros_like(cand)
    for i in range(1, n+1):
        pts = np.argwhere(lab == i)
        if len(pts) < max(10, minfrac*np.pi*ex*ey):
            continue
        rns = rn[pts[:,0], pts[:,1]]
        if (rns < 0.5).any() or ((rns > 0.9).mean() < 0.18 and
                np.sqrt(((pts[:,1].mean()-cx)/ex)**2 + ((pts[:,0].mean()-cy)/ey)**2) < 0.8):
            keep[pts[:,0], pts[:,1]] = True
    return ndimage.binary_closing(keep, structure=np.ones((3,3))) & (rn <= 1)

def draw_extra(img, cx, cy, size, kind):
    """Small extra object (star/heart) with soft shadow, no outline circle."""
    overlay = Image.new('RGBA', img.size, (0,0,0,0))
    d = ImageDraw.Draw(overlay)
    if kind == 0:  # gold star
        pts = []
        for i in range(10):
            ang = -math.pi/2 + i*math.pi/5
            rad = size if i % 2 == 0 else size*0.48
            pts.append((cx + rad*math.cos(ang), cy + rad*math.sin(ang)))
        d.polygon([(x+2, y+3) for x, y in pts], fill=(60,40,0,90))
        d.polygon(pts, fill=(255,196,0,255), outline=(255,255,255,255), width=3)
    else:  # pink heart
        r = size*0.55
        d.ellipse([cx-r+2, cy-r*0.9+3, cx+2, cy+r*0.2+3], fill=(90,0,40,90))
        d.ellipse([cx-2, cy-r*0.9+3, cx+r+2, cy+r*0.2+3], fill=(90,0,40,90))
        d.polygon([(cx-r+2, cy-r*0.25+3), (cx+r+2, cy-r*0.25+3), (cx+2, cy+size+3)], fill=(90,0,40,90))
        d.ellipse([cx-r, cy-r*0.9, cx, cy+r*0.2], fill=(255,77,141,255))
        d.ellipse([cx, cy-r*0.9, cx+r, cy+r*0.2], fill=(255,77,141,255))
        d.polygon([(cx-r, cy-r*0.25), (cx+r, cy-r*0.25), (cx, cy+size)], fill=(255,77,141,255))
    overlay = overlay.filter(ImageFilter.GaussianBlur(0.6))
    return Image.alpha_composite(img.convert('RGBA'), overlay).convert('RGB')

def make_b(im, ds):
    a = np.asarray(im.convert('RGB')).astype(np.float64)/255
    h, w, _ = a.shape
    mx, mn = a.max(2), a.min(2); df = mx - mn
    sat = np.where(mx > 0, df/np.maximum(mx, 1e-9), 0); val = mx
    r, g, b = a[:,:,0], a[:,:,1], a[:,:,2]; hue = np.zeros_like(mx)
    m = (df > 1e-9) & (mx == r); hue[m] = ((g-b)[m]/df[m]) % 6
    m = (df > 1e-9) & (mx == g); hue[m] = (b-r)[m]/df[m] + 2
    m = (df > 1e-9) & (mx == b); hue[m] = (r-g)[m]/df[m] + 4
    hue /= 6
    gray = a.mean(2)
    grad = ndimage.gaussian_filter(np.hypot(ndimage.sobel(gray,0), ndimage.sobel(gray,1)), 1)
    out_h, out_s = hue.copy(), sat.copy()
    yy, xx = np.mgrid[0:h, 0:w]
    extras = []
    for idx, (x, y, rx, ry, deg, label) in enumerate(ds):
        x, y, rx, ry, deg = map(float, (x, y, rx, ry, deg))
        cx, cy = x/100*w, y/100*h; ex, ey = rx/100*w*1.1, ry/100*h*1.1
        rn = np.sqrt(((xx-cx)/ex)**2 + ((yy-cy)/ey)**2)
        inner = (rn < 0.6) & (sat > 0.42) & (val > 0.1) & (val < 0.97)
        if inner.sum() < 15:
            inner = (rn < 0.6) & (sat > 0.28)
        bins = np.zeros(36)
        np.add.at(bins, (hue[inner]*36).astype(int) % 36, (grad[inner]**2)*sat[inner])
        smooth = np.array([bins[i-1] + 2*bins[i] + bins[(i+1) % 36] for i in range(36)])
        target = (smooth.argmax() + 0.5)/36
        named = [v for k, v in COLORS.items() if k in label.lower()]
        if named:
            s2 = smooth.copy()
            for i in range(36):
                if min(abs(i*10-named[0]), 360-abs(i*10-named[0])) > 45:
                    s2[i] = 0
            target = (s2.argmax() + 0.5)/36 if s2.max() > 0 else named[0]/360
        elif 170 < target*360 < 250:
            ring = (rn > 0.85) & (rn <= 1) & (sat > 0.2)
            rb = np.zeros(36); np.add.at(rb, (hue[ring]*36).astype(int) % 36, 1)
            if rb.sum() and rb[17:26].sum()/rb.sum() > 0.12:
                s2 = smooth.copy(); s2[17:26] = 0
                target = (s2.argmax() + 0.5)/36 if s2.max() > 0 else 45/360
        dh = np.abs(hue - target); dh = np.minimum(dh, 1-dh)*360
        tvals = val[inner & (dh < 20)]; vmed = np.median(tvals) if len(tvals) else 0.6
        keep = components((dh < 30) & (sat > 0.26) & (np.abs(val-vmed) < 0.42) & (rn <= 1),
                          rn, cx, cy, ex, ey)
        boost = 0.2
        if keep.sum() < 40:
            ring = (rn > 0.85) & (rn <= 1)
            ring_v = np.median(val[ring]) if ring.any() else 0.5
            cand2 = (rn < 0.9) & (sat > 0.10) & (val > ring_v + 0.10)
            if named:
                cand2 &= (dh < 50)
            keep2 = components(cand2, rn, cx, cy, ex, ey, minfrac=0.002)
            if keep2.sum() > keep.sum():
                keep, boost = keep2, 0.9
        if keep.sum() < 40:
            extras.append((cx, cy, idx % 2))
            continue
        alpha = np.clip(ndimage.gaussian_filter(keep.astype(float), 0.9)*1.7, 0, 1)
        alpha *= np.clip((sat-0.05)/0.15, 0.25, 1) * np.clip((1-rn)/0.12, 0, 1)**0.5
        out_h = (out_h + alpha*deg/360) % 1
        out_s = np.clip(out_s + alpha*boost*(1-out_s), 0, 1)
    hh = out_h*6; i = np.floor(hh).astype(int) % 6; f = hh - np.floor(hh)
    p, q, t = val*(1-out_s), val*(1-f*out_s), val*(1-(1-f)*out_s)
    rgb = np.zeros_like(a)
    for c, v in zip([i==0,i==1,i==2,i==3,i==4,i==5],
                    [(val,t,p),(q,val,p),(p,val,t),(p,q,val),(t,p,val),(val,p,q)]):
        for k in range(3):
            rgb[:,:,k] = np.where(c, v[k], rgb[:,:,k])
    img = Image.fromarray((np.clip(rgb, 0, 1)*255).astype(np.uint8))
    for cx, cy, kind in extras:
        img = draw_extra(img, cx, cy, max(13, w*0.055), kind)
    return img, len(extras)

def main():
    scenes, packs = load_data()
    out_dir = os.path.join(ROOT, 'src/assets/images/3d_scenes/spot_b')
    b64_dir = os.path.join(ROOT, 'assets-b64/src/assets/images/3d_scenes/spot_b')
    os.makedirs(out_dir, exist_ok=True); os.makedirs(b64_dir, exist_ok=True)
    total_extras = 0
    for pack, scene in enumerate(scenes):
        im = Image.open(os.path.join(ROOT, f'src/assets/images/3d_scenes/{scene}.jpg'))
        bb, extras = make_b(im, packs[pack])
        total_extras += extras
        path = os.path.join(out_dir, f'{scene}_b.jpg')
        bb.save(path, quality=90)
        with open(os.path.join(b64_dir, f'{scene}_b.jpg.b64'), 'w') as fh:
            fh.write(base64.b64encode(open(path, 'rb').read()).decode())
        print(pack, scene, 'extras', extras)
    print('done, total extras', total_extras)

if __name__ == '__main__':
    main()
